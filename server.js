import express from "express";
import fs from "fs-extra";

const app = express();

app.get("/", (req, res) => {
  const ip = req.headers["x-forwarded-for"] || req.socket.remoteAddress;

  fs.appendFileSync("ips.txt", `Novo acesso: ${ip}\n`);
  console.log("Acesso de:", ip);

  res.send(`
    <html>
      <head>
        <title>Surpresa 💜</title>
        <style>
          body { font-family:sans-serif; text-align:center; margin-top:50px; background:#fce4ec; }
          h1 { color:#880e4f; }
          p { font-size:1.2em; }
          .heart { color:red; animation:beat 1s infinite; }
          @keyframes beat { 0%,100% {transform:scale(1);} 50% {transform:scale(1.3);} }
        </style>
      </head>
      <body>
        <h1>Oi, My Angel <span class="heart">❤️</span></h1>
        <p>Eu sempre sei onde tu estás 😏</p>
      </body>
    </html>
  `);
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Rodando na porta ${port}...`));
