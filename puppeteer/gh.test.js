let page;

const checkTitleContains = async (expected) => {
  const title = await page.title();
  expect(title).toContain(expected);
};

describe("Github page tests", () => {
  beforeEach(async () => {
    page = await browser.newPage();
    await page.goto("https://github.com/team", { waitUntil: "domcontentloaded" });
  }, 15000);

  afterEach(async () => {
    await page.close();
  });

  test("Github home page title after header link click", async () => {
    const expected = "GitHub · Change is constant";
    const firstLink = await page.$("header div div a");
    await firstLink.click();
    await page.waitForNavigation({ waitUntil: "domcontentloaded" });
    await checkTitleContains(expected);
  }, 15000);

  test("The first link has correct href", async () => {
    const expected = "#start-of-content";
    const actual = await page.$eval("a", (link) => link.getAttribute("href"));
    expect(actual).toBe(expected);
  }, 10000);

  test("The page contains Sign up button", async () => {
    const expected = "Get started with Team";
    const btnSelector = ".btn-large-mktg.btn-mktg";
    await page.waitForSelector(btnSelector, { visible: true });
    const actual = await page.$eval(btnSelector, (el) => el.textContent.trim());
    expect(actual).toContain(expected);
  }, 10000);
});

describe("Github other pages tests", () => {
  beforeEach(async () => {
    page = await browser.newPage();
  }, 15000);

  afterEach(async () => {
    await page.close();
  });

  test("Github Features page has correct title", async () => {
    await page.goto("https://github.com/features", { waitUntil: "domcontentloaded" });
    await checkTitleContains("Features");
  }, 15000);

  test("Github Pricing page has correct title", async () => {
    await page.goto("https://github.com/pricing", { waitUntil: "domcontentloaded" });
    await checkTitleContains("Pricing");
  }, 15000);

  test("Github About page has correct title", async () => {
    await page.goto("https://github.com/about", { waitUntil: "domcontentloaded" });
    await checkTitleContains("GitHub");
  }, 15000);
});