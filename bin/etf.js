#! /usr/bin/env node

const argv_vals         = require('./etf/process_argv')
const {edit_text_files} = require('../lib/process_cli')

edit_text_files(argv_vals)
