const express = require("express");
const cors = require("cors");
const session = require("express-session");
const passport = require("passport");
const GoogleStrategy = require("passport-google-oauth20").Strategy;
require("dotenv").config();

const app = express();

app.set("trust proxy", 1);

app.use(cors({
  origin: "https://jubilant-eureka-wwj4xrrjqxv2ggrq-5173.app.github.dev",
  credentials: true
}));

app.use(session({
  secret: "secretkey",
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: true,
    sameSite: "none",
    httpOnly: true
  }
}));

app.use(passport.initialize());
app.use(passport.session());

passport.serializeUser((user, done) => done(null, user));
passport.deserializeUser((user, done) => done(null, user));

passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  callbackURL: "https://jubilant-eureka-wwj4xrrjqxv2ggrq-3000.app.github.dev/auth/google/callback"
}, (accessToken, refreshToken, profile, done) => {
  return done(null, profile);
}));

app.get("/", (req, res) => res.send("Servidor funcionando correctamente"));

app.get("/auth/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

app.get("/auth/google/callback",
  passport.authenticate("google", { failureRedirect: "/" }),
  (req, res) => {
    res.redirect("https://jubilant-eureka-wwj4xrrjqxv2ggrq-5173.app.github.dev/dashboard");
  }
);

app.get("/auth/user", (req, res) => {
  res.send(req.user || null);
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor backend corriendo en https://jubilant-eureka-wwj4xrrjqxv2ggrq-3000.app.github.dev`));
