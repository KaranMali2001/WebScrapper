import { Browser, chromium, Page } from 'playwright';
let browser: Browser | null = null;
const getBrowser = async (): Promise<Browser> => {
  if (!browser) {
    browser = await chromium.launch({
      headless: true,
    });
  }
  return browser;
};

export const scrapperService = {
  scrapeWebsite: async (url: string): Promise<string> => {
    let page: Page | null = null;

    try {
      const browser = await getBrowser();
      page = await browser.newPage();

      await page.goto(url, {
        waitUntil: 'domcontentloaded',
        timeout: 30000,
      });

      await page.waitForLoadState('networkidle', { timeout: 10000 });

      const content = await page.evaluate(() => {
        const scripts = document.querySelectorAll('script, style, noscript');
        scripts.forEach((script) => script.remove());

        // Get all text content
        const bodyText = document.body.innerText || document.body.textContent || '';

        // Clean up the text
        return bodyText.replace(/\s+/g, ' ').replace(/\n+/g, '\n').trim();
      });

      await page.close();

      if (!content || content.length < 50) {
        throw new Error('Failed to extract meaningful content from the website');
      }

      return content;
    } catch (error) {
      if (page) {
        await page.close();
      }
      console.error('Scraping error:', error);
      throw new Error(`Failed to scrape website: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  },

  // Cleanup function to close browser when application shuts down
  closeBrowser: async (): Promise<void> => {
    if (browser) {
      await browser.close();
      browser = null;
    }
  },
};
