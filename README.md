### [edit-text-files](https://github.com/warren-bank/node-edit-text-files)

Apply a batch of search/replace operations on all text files in a directory tree.

#### Installation:

```bash
npm install --global @warren-bank/edit-text-files
```

#### Usage:

```bash
etf <options>

==================
options (general):
==================

"-h"
"--help"
    Print a help message detailing all command-line options.

"-v"
"--version"
    Display the version.

"-d" <dirpath>
"--dir" <dirpath>
    Path to the root of a directory tree,
    which contains the text files to edit.

"-e" <file-extension-csv>
"--file-extensions" <file-extension-csv>
    File extension of text files to edit.
    note: this option can be used multiple times.
    note: multiple values can be entered in a comma-separated list.
    default: "txt,xml"

"-c" <filepath>
"--config-file" <filepath>
    Path to the configuration file,
    which defines the search/replace operations.
```

#### Configuration File:

* CommonJS module that exports an Array of Objects
* each Object:
  - has 2 keys
    * `s`: search term
    * `r`: replace term
* type of search term value can be:
  - String
    * case sensitive
  - RegExp
    * note: the global `g` modifier is added, if not explicitly set
* type of replace term value can be:
  - String
    * replace all matching instances of the search term with this value
    * empty value is OK
  - boolean
    * `false`: remove all lines that contain any matching instance of the search term

#### Configuration File Example:

_configs.js_

```javascript
module.exports = [
  {
    s: 'foo',
    r: 'bar'
  },{
    s: /(?:hello|hi|howdy)/ig,
    r: 'goodbye'
  },{
    s: new RegExp('^\\s*(?:#|//|rem )'),
    r: false
  }
]
```

#### Legal:

* copyright: [Warren Bank](https://github.com/warren-bank)
* license: [GPL-2.0](https://www.gnu.org/licenses/old-licenses/gpl-2.0.txt)
