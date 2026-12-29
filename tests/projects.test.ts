import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { getNextProject, projects } from "../src/content/projects.ts";

test("every project screen has its image file", () => {
  for (const { slug, screens = [] } of projects) {
    for (const { src } of screens) {
      assert.ok(existsSync(`public/work/${src}.webp`), `${slug} is missing public/work/${src}.webp`);
    }
  }
});

test("the next-project links visit every project once and come back", () => {
  const visited = new Set();
  let project = projects[0];
  do {
    visited.add(project.slug);
    project = getNextProject(project);
  } while (project !== projects[0]);
  assert.equal(visited.size, projects.length);
});

test("projects still being built don't link out", () => {
  for (const project of projects) {
    if (!/development|prototype|rebuilt/i.test(project.status)) continue;
    assert.equal(project.liveUrl, undefined, project.slug);
    assert.equal(project.repoUrl, undefined, project.slug);
  }
});
