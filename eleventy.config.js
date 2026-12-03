export default function (eleventyConfig) {
  // Static assets
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/js");
  eleventyConfig.addPassthroughCopy("src/images");


  eleventyConfig.addShortcode("year", () => String(new Date().getFullYear()));

  // Zero-pad numbers: 1 -> "01"
  eleventyConfig.addFilter("pad", (n) => String(n).padStart(2, "0"));

  // Peso price: 189 -> "₱189"
  eleventyConfig.addFilter("peso", (n) => (n === 0 ? "Libre" : "₱" + n));

  // Filter a list of objects by a key/value: silogs | where("category", "classic")
  eleventyConfig.addFilter("where", (list, key, value) =>
    (list || []).filter((item) => item[key] === value)
  );
}

export const config = {
  dir: {
    input: "src",
    includes: "_includes",
    data: "_data",
    output: "_site",
  },
  markdownTemplateEngine: "njk",
  htmlTemplateEngine: "njk",
};
