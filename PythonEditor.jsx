import React from 'react'
import CodeMirror from '@uiw/react-codemirror'
import { python } from '@codemirror/lang-python'
import { oneDark } from '@codemirror/theme-one-dark'

const extensions = [python()]
const setup = { foldGutter: false, tabSize: 4 }
export default function PythonEditor(props) {
  return (
    <CodeMirror
      {...props}
      theme={oneDark}
      minHeight="310px"
      maxHeight="60vh"
      extensions={extensions}
      basicSetup={setup}
    />
  )
}
