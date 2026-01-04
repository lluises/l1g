# L1G translation tool

L1G is a simple tool to implement translations in your HTML webpage which can work without any JavaScript. It is good at providing a handful of languages in a page, like 2, 3, 4... but if you plan on translating your project to more than 5 languages, then this tool might be too basic for your needs (although, it will work).

[See the L1G web page for a live example](https://l1g.kitsune.cat)

- **Author**: [LluisE](https://github.com/lluises)
- **Website**: [https://l1g.kitsune.cat](https://l1g.kitsune.cat)
- **Source**: [https://github.com/lluises/l1g](https://github.com/lluises/l1g)
- **Licence**: [http://www.apache.org/licenses/](http://www.apache.org/licenses/)


## Main features

- **Blazing fast**
- **Easy and intuitive**
- **JavaScript is optional**


## Can I use it in my own website?

**OF COURSE YES!** This is an Open Source project, so I am happy to share it with the world, so feel free to use and reuse this tool everywhere on the world wide web. All the code is under the [Apache 2.0 license](./LICENSE.txt).

You may use my service [l1g.kitsune.cat](https://l1g.kitsune.cat). Or host the files yourself. You can also introduce any modifications you wish, but please keep the "@NOTICE" message. Also, if you ever get rich thanks to this tool, invite me to lunch! (this is not legally enforced, but it would be nice if you did ;).



# Example

```html
<html>
  <head>
    <link rel="stylesheet" href="https://l1g.kitsune.cat/translate.css?full=1&langs=en,es,ca">
    <script src="https://l1g.kitsune.cat/L1G.js"></script> <!-- optional -->
  </head>

  <body>
    <div class='l1g-selector'></div> <!-- optional -->

    <p l="en">My text in english</p>
    <p l="es">Mi texto en castellano</p>
    <p l="ca">El meu text en català</p>
  </body>
</html>
```

# How does it work

The main idea is to use a CSS stylesheet that automaticly adapts to the user prefered language, by detecting it on the server side, and hidding all other language's text:

```html
<link rel="stylesheet" href="https://l1g.kitsune.cat/translate.css?langs=en,es,ca">
```

Don't forget to specify the available languages in the "?langs=..." parameter if you want to use L1G without JavaScript. Optionally, some JavaScript can be loaded to give a more rich expirience, such as allowing the user to change the language and remember that preference in a cookie, besides automaticly detecting available languages:

```html
<script src="https://l1g.kitsune.cat/L1G.js"></script>
```

With the JavaScript code, you can place the translate button wherever you wish on your website by creating the following DIV tag:

```html
<div class='l1g-selector'></div>
```

The js code also exposes the following functions for you to play with:
**L1G(lang, force)** to apply the translation for the given language. If false is false, then the following criteria will be used:

1. L1G(lang) lang parameter
2. Language cookie ("language")
3. Web browser preference
4. Defined window.L1G_DEFAULT_LANGUAGE global
5. "en" (English)

Then, you simply write your static HTML file (it also works with dynamic content), and add the translations you wish by using the following pattern for HTML elemen attributes:

```
l="LANGUAGE_CODE"
```

Where LANGUAGE_CODE is a two letter representation as defined by the [ISO 639-1 Code](https://www.loc.gov/standards/iso639-2/php/code_list.php).



# Open Source ♥

L1G is an Open Source project created by LluísE. You may find a copy of [all the code here, at my GitHub account](https://https://github.com/lluises/l1g)



# LICENSE

[Apache 2.0 license](./LICENSE.txt). Online version: http://www.apache.org/licenses/
