import * as fs from "node:fs";
import * as path from "node:path";

const inDir = "/input";
const outDir = "/output";
const name = fs.readdirSync(inDir).find((f) => f.endsWith(".in")) as string;
const outName = name.slice(0, -3) + ".out";
const data = fs.readFileSync(path.join(inDir, name));

if (data.length === 0) {
  fs.writeFileSync(path.join(outDir, outName), data);
} else {
  const starts: number[] = [0];
  for (let i = 0; i < data.length; i++) {
    if (data[i] === 10 && i + 1 < data.length) starts.push(i + 1);
  }
  const endsWithLf = data[data.length - 1] === 10;
  const out = Buffer.alloc(data.length + (endsWithLf ? 0 : 1));
  let pos = 0;
  for (let k = starts.length - 1; k >= 0; k--) {
    const s = starts[k];
    let e = k + 1 < starts.length ? starts[k + 1] - 1 : data.length;
    if (k === starts.length - 1 && endsWithLf) e = data.length - 1;
    data.copy(out, pos, s, e);
    pos += e - s;
    out[pos++] = 10;
  }
  fs.writeFileSync(path.join(outDir, outName), out);
}
