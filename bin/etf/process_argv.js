const process_argv = require('@warren-bank/node-process-argv')

const argv_flags = {
  "--help":                                 {bool: true},
  "--version":                              {bool: true},

  "--dir":                                  {file: "path-exists"},
  "--file-extensions":                      {many: true},
  "--config-file":                          {file: "module"}
}

const argv_flag_aliases = {
  "--help":                                 ["-h"],
  "--version":                              ["-v"],
  "--dir":                                  ["-d"],
  "--file-extensions":                      ["-e"],
  "--config-file":                          ["-c"]
}

let argv_vals = {}

try {
  argv_vals = process_argv(argv_flags, argv_flag_aliases)
}
catch(e) {
  console.log('ERROR: ' + e.message)
  process.exit(1)
}

if (argv_vals["--help"]) {
  const help = require('./help')
  console.log(help)
  process.exit(0)
}

if (argv_vals["--version"]) {
  const data = require('../../package.json')
  console.log(data.version)
  process.exit(0)
}

if (!argv_vals["--dir"]){
  console.log("ERROR: Directory path is required.")
  process.exit(0)
}

if (!argv_vals["--file-extensions"] || !argv_vals["--file-extensions"].length){
  argv_vals["--file-extensions"] = ["txt,xml"]
}

if (!argv_vals["--config-file"] || !Array.isArray(argv_vals["--config-file"]) || !argv_vals["--config-file"].length){
  console.log("ERROR: Configuration file is required.")
  process.exit(0)
}

// validate configs
for (const rule of argv_vals["--config-file"]) {
  let error = false

  error = error || !rule || !(rule instanceof Object) || !rule.s || !rule.r
  error = error || ((typeof rule.s !== 'string') && !(rule.s instanceof RegExp))
  error = error || ((typeof rule.r !== 'string') && (rule.r !== false))

  if (error) {
    console.log("ERROR: Configuration file contains an invalid rule.")
    process.exit(0)
  }

  // normalize RegExp: always use 'g' modifier
  if ((rule.s instanceof RegExp) && !rule.s.global) {
    rule.s = new RegExp(rule.s.source, rule.s.flags + 'g')
  }
}

// split file extension CSV
{
  const split_ext = ext => {
    return ext
      .split(/\s*[,:]\s*/g)
      .filter(chunk => !!chunk)
  }

  let all_extensions = []
  for (const ext of argv_vals["--file-extensions"]) {
    all_extensions = [...all_extensions, ...split_ext(ext)]
  }
  if (all_extensions.length > argv_vals["--file-extensions"].length) {
    argv_vals["--file-extensions"] = all_extensions
  }
}

module.exports = argv_vals
