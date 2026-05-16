import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const utf8 = "utf8";

async function readJson(path) {
  return JSON.parse(await readFile(new URL(path, import.meta.url), utf8));
}

test("Russian bias data mirrors the English atlas ids and contains translated text", async () => {
  const enBiases = await readJson("../data/biases.json");
  const ruBiases = await readJson("../data/biases.ru.json");

  assert.deepEqual(
    ruBiases.map((bias) => bias.id),
    enBiases.map((bias) => bias.id),
  );

  const confirmation = ruBiases.find((bias) => bias.id === "confirmation-bias");

  assert.equal(confirmation.title, "Предвзятость подтверждения");
  assert.match(confirmation.shortDescription, /верим/i);
  assert.notEqual(confirmation.category, "Too much information");
});

test("Russian dictionary exposes language switcher and core navigation labels", async () => {
  const ruDictionary = await readJson("../dictionaries/ru.json");

  assert.equal(ruDictionary.nav.atlas, "Атлас");
  assert.equal(ruDictionary.language.switchTo, "English");
  assert.equal(ruDictionary.search.placeholder, "Название или описание искажения");
});
