<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <meta name="color-scheme" content="dark" />
  <title>{{ $title }}</title>
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%2316161a'/%3E%3Ccircle cx='16' cy='16' r='7' fill='none' stroke='%23f5f5f7' stroke-width='2.2'/%3E%3Ccircle cx='16' cy='16' r='2.5' fill='%232997ff'/%3E%3C/svg%3E" />
  <link rel="preload" href="/theme/{{ $theme }}/assets/fonts/SamsungSharpSans-700.woff" as="font" type="font/woff" crossorigin />
  <link rel="preload" href="/theme/{{ $theme }}/assets/fonts/SamsungOne-400.woff" as="font" type="font/woff" crossorigin />
  <link rel="preload" href="/theme/{{ $theme }}/assets/fonts/SamsungOne-700.woff" as="font" type="font/woff" crossorigin />
  <link rel="stylesheet" href="/theme/{{ $theme }}/assets/theme.css?v=9" />
</head>
<body>
  @php
    $xbTheme = $theme ?? 'SamsungObsidian';
    $xbBoot = [
      'title' => $title ?? 'Xboard',
      'description' => $description ?? '',
      'version' => $version ?? '',
      'logo' => $logo ?? '',
      'theme' => $xbTheme,
      'assets_path' => '/theme/' . $xbTheme . '/assets',
      'tagline' => $theme_config['hero_tagline'] ?? '',
    ];
  @endphp
  <script>
    window.XBOARD_BOOT = {!! json_encode($xbBoot, JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) !!};
  </script>

  <div id="toast" class="toast" role="status" aria-live="polite">
    <span class="toast-dot" aria-hidden="true"></span>
    <span id="toastText"></span>
  </div>

  <div id="root">
    <div class="boot-shell">
      <div class="boot-spinner" aria-hidden="true"></div>
    </div>
  </div>

  <div id="modalBackdrop" class="modal-backdrop" role="dialog" aria-modal="true">
    <div id="modalBox" class="modal"></div>
  </div>

  <script src="/theme/{{ $theme }}/assets/qr.js?v=1"></script>
  <script src="/theme/{{ $theme }}/assets/app.js?v=10"></script>
  {!! $theme_config['custom_html'] ?? '' !!}
</body>
</html>
