const help = `
usage:
======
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
`

module.exports = help
