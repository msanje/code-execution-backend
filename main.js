import { spawn } from "child_process";
import express from "express";

// Q: What is going on here ?

const app = new express();

app.get("/", (req, res) => {
  const body = req.body;
  const { code, language } = body;

  console.log("code:", code);
  console.log("language: ", language);

  const child = spawn("node", ["-e", code]);

  child.stdout.on("data", (data) => {
    // console.log(data.toString().trim());
    process.stdout.write(data);
  });

  child.stderr.on("data", (data) => {
    console.error(data.toString());
  });

  res.status(200).json({});
});

app.listen(3001, () => {
  console.log("Code execution server listening on PORT 3001");
});
