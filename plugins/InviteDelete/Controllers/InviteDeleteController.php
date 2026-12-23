<?php

namespace Plugin\InviteDelete\Controllers;

use App\Http\Controllers\Controller;
use App\Models\InviteCode;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Laravel\Sanctum\PersonalAccessToken;

class InviteDeleteController extends Controller
{
    private function resolveCurrentTokenId(Request $request, $user): ?int
    {
        if (!$user) {
            return null;
        }
        $current = $user->currentAccessToken();
        if ($current && !empty($current->id)) {
            return (int) $current->id;
        }
        $rawBearer = $request->bearerToken();
        if (!$rawBearer) {
            $authHeader = trim((string) $request->header('Authorization', ''));
            if (stripos($authHeader, 'Bearer ') === 0) {
                $rawBearer = trim(substr($authHeader, 7));
            } elseif ($authHeader !== '') {
                $rawBearer = $authHeader;
            }
        }
        if ($rawBearer) {
            $found = PersonalAccessToken::findToken($rawBearer);
            if ($found && (int) $found->tokenable_id === (int) $user->id) {
                return (int) $found->id;
            }
        }
        return null;
    }
    public function delete(Request $request): JsonResponse
    {
        $code = trim((string) $request->input('code', ''));
        if ($code === '') {
            return response()->json([
                'status' => 'fail',
                'message' => __('Invite code is required'),
                'data' => null,
                'error' => null,
            ], 422);
        }

        $deleted = InviteCode::where('user_id', $request->user()->id)
            ->where('code', $code)
            ->where('status', InviteCode::STATUS_UNUSED)
            ->delete();

        if (!$deleted) {
            return response()->json([
                'status' => 'fail',
                'message' => __('Invite code not found or already used'),
                'data' => null,
                'error' => null,
            ], 404);
        }

        return response()->json([
            'status' => 'success',
            'message' => 'ok',
            'data' => true,
            'error' => null,
        ]);
    }

    public function activeSessions(Request $request): JsonResponse
    {
        $user = $request->user('sanctum') ?? $request->user();
        $currentId = $this->resolveCurrentTokenId($request, $user);
        $sessions = $user->tokens()->get()->map(function ($tok) use ($currentId) {
            $arr = $tok->toArray();
            $arr['is_current'] = ($currentId !== null && (int) $tok->id === $currentId);
            return $arr;
        })->values()->all();

        return response()->json([
            'status' => 'success',
            'message' => 'ok',
            'data' => [
                'current_session_id' => $currentId,
                'sessions' => $sessions,
            ],
            'error' => null,
        ]);
    }

    public function revokeOtherSessions(Request $request): JsonResponse
    {
        $user = $request->user('sanctum') ?? $request->user();
        $currentId = $this->resolveCurrentTokenId($request, $user);
        if ($currentId === null) {
            return response()->json([
                'status' => 'fail',
                'message' => __('Unable to identify current session'),
                'data' => null,
                'error' => null,
            ], 400);
        }

        $deleted = $user->tokens()->where('id', '!=', $currentId)->delete();

        return response()->json([
            'status' => 'success',
            'message' => 'ok',
            'data' => [
                'revoked' => (int) $deleted,
                'kept_session_id' => $currentId,
            ],
            'error' => null,
        ]);
    }
}
