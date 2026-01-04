<?php
header("Content-type: text/css");

error_reporting(E_ERROR | E_PARSE); // Disabled in production


function prefered_language(array $available_languages, $http_accept_language) {
    $available_languages = array_flip($available_languages);
    $langs;

    preg_match_all(
        '~([\w-]+)(?:[^,\d]+([\d.]+))?~',
        strtolower($http_accept_language),
        $matches,
        PREG_SET_ORDER
    );

    foreach($matches as $match) {
        list($a, $b) = explode('-', $match[1]) + array('', '');
        $value = isset($match[2]) ? (float) $match[2] : 1.0;

        if (isset($available_languages[$match[1]])) {
            $langs[$match[1]] = $value;
            continue;
        }

        if (isset($available_languages[$a])) {
            $langs[$a] = $value - 0.1;
        }
    }

    if ($langs) {
        arsort($langs);
    } else {
        $langs = [];
    }

    return $langs;
}

// HTTP parameters
$full = isset($_GET['full']) ? $_GET['full'] : false;

$raw_langs = isset($_GET['langs']) ? $_GET['langs'] : '';
$available = array_filter(
    explode(',', strtolower($raw_langs)),
    (fn($l): string => strlen($l) == 2),
);


// Detect user language
$ranking = prefered_language($available, $_SERVER['HTTP_ACCEPT_LANGUAGE']);
if (!$ranking) {
    if ($available) {
        $ranking[$available[0]] = 0.01;
    } else {
        $ranking["en"] = 0.0;
    }
}

$lang = array_key_first($ranking);


// L1G CSS CODE
echo "/* L1G https://l1g.kitsune.cat/ */\n";
echo "[l]{display:block};";
echo "[l~=\"$lang\"]{display:revert;}\n";


// Include the rest of CSS code
if ($full) {
    $base_css = file_get_contents("./base.css", true, null);
    echo $base_css;
}
?>
