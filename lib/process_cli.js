const fs    = require("fs");
const path  = require("path");
const {EOL} = require('os')

const process_cli = function(argv_vals){
  const dir             = argv_vals["--dir"]
  const file_extensions = argv_vals["--file-extensions"]
  const configs         = argv_vals["--config-file"]

  main(dir, file_extensions, configs)
}

module.exports = {edit_text_files: process_cli}

// -----------------------------------------------------------------------------

const main = (dir, file_extensions, configs) => {
  const filepaths = getFilepathsInDir(dir, file_extensions)

  for (const filepath of filepaths) {
    processFilepath(filepath, configs)
  }
}

// -----------------------------------------------------------------------------

const getFilepathsInDir = (dir, file_extensions) => {
  const filepaths = []

  const callback = ({filepath}) => {
    if (filePathHasExtension(filepath, file_extensions)) {
      filepaths.push(filepath)
    }
  }

  walkSync(dir, callback)
  return filepaths
}

const filePathHasExtension = (filepath, file_extensions) => {
  for (const ext of file_extensions) {
    if (filepath.endsWith(ext)) return true
  }
  return false
}

const walkSync = (dir, callback) => {
  const files = fs.readdirSync(dir);
  files.forEach((file) => {
    var filepath = path.join(dir, file);
    const stats = fs.statSync(filepath);
    if (stats.isDirectory()) {
      walkSync(filepath, callback);
    }
    else if (stats.isFile()) {
      callback({dir, file, filepath, stats});
    }
  })
}

// -----------------------------------------------------------------------------

const processFilepath = (filepath, configs) => {
  const lines  = fs.readFileSync(filepath, {encoding: 'utf8'}).split(/\r?\n/)
  let did_edit = false

  // process lines in reverse order
  for (let i = (lines.length - 1); i >= 0; i--) {
    const old_line = lines[i]
    const new_line = processLine(old_line, configs)

    if (new_line === old_line) continue
    did_edit = true

    if (new_line === false)
      lines.splice(i, 1)
    else
      lines[i] = new_line
  }

  if (did_edit) {
    fs.writeFileSync(filepath, lines.join(EOL), {encoding: 'utf8'})
  }
}

const processLine = (old_line, configs) => {
  let new_line = old_line

  for (const rule of configs) {
    if (rule.s instanceof RegExp)
      rule.s.lastIndex = 0

    if (rule.r === false) {
      if (rule.s instanceof RegExp) {
        if (rule.s.test(line)) return false
      }
      else {
        if (line.includes(rule.s)) return false
      }
    }
    else {
      new_line = new_line.replaceAll(rule.s, rule.r)
    }
  }

  return new_line
}
