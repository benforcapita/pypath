importScripts('/generated/pyodide.js')
const ready = loadPyodide({ indexURL: '/generated/' })
onmessage = async ({ data: { code, tests } }) => {
  try {
    const py = await ready
    py.globals.set('source', code)
    py.globals.set('cases', JSON.stringify(tests))
    const result = py.runPython(`
import contextlib, io, json, traceback
class Output(io.StringIO):
    def write(self, s):
        return super().write(s[:max(0, 12000-self.tell())])
out = Output()
results = []
scope = {"__name__":"__main__"}
with contextlib.redirect_stdout(out), contextlib.redirect_stderr(out):
    try:
        exec(compile(source, "main.py", "exec"), scope)
    except BaseException:
        traceback.print_exc(limit=-4)
    else:
        for call, expected in json.loads(cases):
            try:
                actual = out.getvalue().rstrip("\\n") if call == "printed output" else eval(call, scope)
                target = eval(expected, {})
                results.append(dict(call=call, expected=expected, actual=repr(actual)[:1000],
                                    ok=actual == target and type(actual) == type(target)))
            except BaseException as exc:
                # A failing case must not prevent later requirements from running.
                results.append(dict(call=call, expected=expected, ok=False,
                                    actual=f"{type(exc).__name__}: {exc}"[:1000]))
json.dumps(dict(output=out.getvalue(), results=results))
`)
    postMessage(JSON.parse(result))
  } catch (e) {
    postMessage({ output: String(e), results: [] })
  }
}
