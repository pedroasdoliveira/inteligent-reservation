import { test, expect } from "@playwright/test";

test("home page loads", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Create Next App|Reservas/i);
});

test("graphql health query responds", async ({ request }) => {
  const response = await request.post("/api/graphql", {
    data: {
      query: "{ health }",
    },
  });

  expect(response.ok()).toBeTruthy();
  const body = await response.json();
  expect(body.data.health).toBe("ok");
});
