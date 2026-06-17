const categories = {
  logo: {
    name: "Logo",
    short: "Brand identity prompt",
    icon: "◆",
    topic: "premium skincare brand",
    title: "Logo Prompt",
    templates: [
      {
        title: "Minimal Brand Mark",
        description: "Clean, scalable logo prompt for a serious startup or ecommerce brand.",
        score: "4.9",
        uses: "12.4k",
        body: ({ topic, tone, lang }) =>
          `Create a premium logo concept for "${topic}". Style: ${tone}, minimal, memorable, vector-friendly. Include 3 directions: symbol-only mark, wordmark, and combined lockup. Language: ${lang}. Add color palette, font style, spacing notes, and negative prompts: no mockup, no 3D, no watermark.`
      },
      {
        title: "Luxury Monogram",
        description: "Elegant prompt for initials, boutiques, creators, salons, and agencies.",
        score: "4.8",
        uses: "8.1k",
        body: ({ topic, tone, lang }) =>
          `Design a luxury monogram logo prompt for "${topic}" in ${lang}. Make it ${tone}, high-end, simple enough for print and social profile images. Ask the AI to produce: symbol idea, typography direction, color codes, brand feeling, and 5 slogan options.`
      },
      {
        title: "Mascot Logo Kit",
        description: "More expressive brand prompt for channels, gaming, food, or local businesses.",
        score: "4.7",
        uses: "6.6k",
        body: ({ topic, tone, lang }) =>
          `Generate a mascot logo brief for "${topic}". Tone: ${tone}. Language: ${lang}. Include character personality, pose, color palette, outline style, icon usage, and a short prompt for an image model. Keep it brand-safe and easy to recognize at small size.`
      }
    ]
  },
  reel: {
    name: "Reel Caption",
    short: "Hooks and viral captions",
    icon: "▶",
    topic: "new cafe opening",
    title: "Reel Caption Prompt",
    templates: [
      {
        title: "Viral Hook Pack",
        description: "Caption, hook, CTA, and hashtag pack for short-form content.",
        score: "4.9",
        uses: "18.7k",
        body: ({ topic, tone, lang }) =>
          `Write 10 Instagram/Facebook reel captions about "${topic}" in ${lang}. Tone: ${tone}. Each caption needs a 3-second hook, curiosity line, emotional payoff, CTA, and 8 targeted hashtags. Keep captions natural, not spammy.`
      },
      {
        title: "Storytelling Caption",
        description: "Mini-story captions that feel human and sell softly.",
        score: "4.8",
        uses: "9.9k",
        body: ({ topic, tone, lang }) =>
          `Create 6 storytelling reel captions for "${topic}" in ${lang}. Tone: ${tone}. Structure each as: relatable problem, small twist, benefit, short CTA. Add one pinned comment idea and one text overlay idea for every caption.`
      },
      {
        title: "Launch Announcement",
        description: "Best for product drops, events, and local business campaigns.",
        score: "4.6",
        uses: "7.2k",
        body: ({ topic, tone, lang }) =>
          `Generate launch reel copy for "${topic}" in ${lang}. Tone: ${tone}. Include 5 caption options, 5 opening hook lines, 5 on-screen text sequences, CTA variations, and hashtag clusters for local discovery.`
      }
    ]
  },
  cv: {
    name: "CV",
    short: "Resume and career prompts",
    icon: "☰",
    topic: "junior frontend developer",
    title: "CV Prompt",
    templates: [
      {
        title: "ATS Resume Rewrite",
        description: "Turns rough experience into clean, recruiter-friendly bullet points.",
        score: "4.9",
        uses: "15.2k",
        body: ({ topic, tone, lang }) =>
          `Act as an ATS resume expert. Rewrite a CV for "${topic}" in ${lang}. Tone: ${tone}. Produce: professional summary, skills grouped by category, 8 achievement-focused bullet points with metrics placeholders, project descriptions, and missing keyword suggestions.`
      },
      {
        title: "No Experience CV",
        description: "Smart prompt for students, freshers, and career switchers.",
        score: "4.8",
        uses: "11.3k",
        body: ({ topic, tone, lang }) =>
          `Create a fresher-friendly CV prompt for "${topic}" in ${lang}. Tone: ${tone}. Highlight transferable skills, coursework, projects, volunteering, certifications, and a confident summary. Avoid fake experience; use placeholders where details are needed.`
      },
      {
        title: "Cover Letter Builder",
        description: "Role-specific cover letter with strong opening and proof points.",
        score: "4.7",
        uses: "5.8k",
        body: ({ topic, tone, lang }) =>
          `Write a tailored cover letter for a "${topic}" application in ${lang}. Tone: ${tone}. Include a strong opening, role-fit paragraph, 3 proof points, company-interest line, and concise closing. Keep it under 250 words.`
      }
    ]
  },
  business: {
    name: "Business Idea",
    short: "Startup and offer prompts",
    icon: "↗",
    topic: "AI service for local restaurants",
    title: "Business Idea Prompt",
    templates: [
      {
        title: "One-Page Startup Idea",
        description: "Market, offer, target customer, pricing, and first 7 days.",
        score: "4.9",
        uses: "14.6k",
        body: ({ topic, tone, lang }) =>
          `Develop a practical business idea around "${topic}" in ${lang}. Tone: ${tone}. Include target customer, problem, offer, pricing, acquisition channel, startup cost, first 7-day action plan, and 5 risks with fixes.`
      },
      {
        title: "Lean Validation Plan",
        description: "Test demand before spending money.",
        score: "4.8",
        uses: "8.4k",
        body: ({ topic, tone, lang }) =>
          `Create a lean validation plan for "${topic}" in ${lang}. Tone: ${tone}. Include hypothesis, landing page promise, 10 interview questions, MVP scope, success metrics, and a 14-day experiment calendar.`
      },
      {
        title: "Offer and Ad Angles",
        description: "Turns an idea into packages, hooks, and sales messages.",
        score: "4.7",
        uses: "7.1k",
        body: ({ topic, tone, lang }) =>
          `Turn "${topic}" into 3 sellable offers in ${lang}. Tone: ${tone}. For each offer include customer pain, promise, deliverables, price range, guarantee idea, sales hook, and short ad copy.`
      }
    ]
  }
};

const state = {
  category: "logo",
  language: "Bangla",
  imageSize: "square",
  geminiKey: localStorage.getItem("promptbazaar:gemini-key") || "",
  saved: JSON.parse(localStorage.getItem("promptbazaar:saved") || "[]")
};

const freeApi = {
  name: "Pollinations AI",
  textBase: "https://text.pollinations.ai",
  imageBase: "https://image.pollinations.ai/prompt",
  textModel: "openai",
  imageModel: "flux",
  timeout: 12000
};

const geminiApi = {
  name: "Gemini API",
  model: "gemini-3.5-flash",
  imageModel: "gemini-3.1-flash-image",
  endpoint: "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent",
  imageEndpoint: "https://generativelanguage.googleapis.com/v1/models/gemini-3.1-flash-image:generateContent"
};

const $ = (selector) => document.querySelector(selector);
const categoryGrid = $("#categoryGrid");
const promptGrid = $("#promptGrid");
const promptOutput = $("#promptOutput");
const apiPill = $("#apiPill");
const toast = $("#toast");

function withTimeout(ms = freeApi.timeout) {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), ms);
  return { controller, timeout };
}

function freeTextUrl(prompt) {
  const params = new URLSearchParams({
    model: freeApi.textModel,
    system: "You create useful marketplace-ready AI prompts. Return only the requested output."
  });
  return `${freeApi.textBase}/${encodeURIComponent(prompt)}?${params.toString()}`;
}

function freeImageUrl(prompt, width, height, seed = Date.now()) {
  const params = new URLSearchParams({
    width,
    height,
    seed,
    nologo: "true",
    enhance: "true",
    model: freeApi.imageModel
  });
  return `${freeApi.imageBase}/${encodeURIComponent(prompt)}?${params.toString()}`;
}

function freeImageUrlFallback(prompt, width, height, seed = Date.now()) {
  const params = new URLSearchParams({
    width,
    height,
    seed
  });
  return `${freeApi.imageBase}/${encodeURIComponent(prompt)}?${params.toString()}`;
}

function proxiedImageUrl(url) {
  const cleanUrl = url.replace(/^https?:\/\//, "");
  return `https://images.weserv.nl/?url=${encodeURIComponent(cleanUrl)}&output=jpg`;
}

function setApiStatus(status, text) {
  const dot = $("#apiStatusDot");
  const label = $("#apiStatusText");
  if (!dot || !label) return;
  dot.classList.remove("online", "offline");
  if (status === "online") dot.classList.add("online");
  if (status === "offline") dot.classList.add("offline");
  label.textContent = text;
}

function updateApiProviderUI() {
  const hasGemini = Boolean(state.geminiKey);
  $("#apiProviderName").textContent = hasGemini ? "Gemini API" : "Pollinations AI";
  $("#apiProviderNote").textContent = hasGemini
    ? "Gemini key saved locally. Text and photo generation use Gemini first."
    : "No-key fallback. Add Gemini key for stronger prompt generation.";
  $("#geminiKeyInput").placeholder = hasGemini ? "Gemini key saved locally" : "Paste new Gemini key here";
  apiPill.textContent = hasGemini ? "Gemini ready" : "Local engine";
}

function extractGeminiText(data) {
  return data?.candidates?.[0]?.content?.parts?.map((part) => part.text || "").join("").trim() || "";
}

async function generateWithGemini(prompt) {
  const { controller, timeout } = withTimeout(16000);
  try {
    const response = await fetch(geminiApi.endpoint, {
      method: "POST",
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": state.geminiKey
      },
      body: JSON.stringify({
        system_instruction: {
          parts: [
            {
              text: "You create useful marketplace-ready AI prompts. Return only the requested prompt text."
            }
          ]
        },
        contents: [
          {
            parts: [{ text: prompt }]
          }
        ],
        generationConfig: {
          temperature: 0.8,
          maxOutputTokens: 900
        }
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(errorText || "Gemini request failed");
    }

    return extractGeminiText(await response.json());
  } finally {
    window.clearTimeout(timeout);
  }
}

function extractGeminiImage(data) {
  const parts = data?.candidates?.[0]?.content?.parts || [];
  const imagePart = parts.find((part) => part.inlineData?.data || part.inline_data?.data);
  const inline = imagePart?.inlineData || imagePart?.inline_data;
  if (!inline?.data) return null;
  return {
    data: inline.data,
    mimeType: inline.mimeType || inline.mime_type || "image/png"
  };
}

async function generateImageWithGemini(prompt) {
  const { controller, timeout } = withTimeout(30000);
  try {
    const response = await fetch(geminiApi.imageEndpoint, {
      method: "POST",
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": state.geminiKey
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: prompt }]
          }
        ]
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(errorText || "Gemini image request failed");
    }

    const image = extractGeminiImage(await response.json());
    if (!image) throw new Error("Gemini did not return an image");
    return `data:${image.mimeType};base64,${image.data}`;
  } finally {
    window.clearTimeout(timeout);
  }
}

function saveGeminiKey() {
  const key = $("#geminiKeyInput").value.trim();
  if (!key) {
    showToast("Paste a Gemini key first.");
    return;
  }
  state.geminiKey = key;
  localStorage.setItem("promptbazaar:gemini-key", key);
  $("#geminiKeyInput").value = "";
  updateApiProviderUI();
  setApiStatus("online", "Gemini key saved locally");
  showToast("Gemini key saved in this browser.");
}

function clearGeminiKey() {
  state.geminiKey = "";
  localStorage.removeItem("promptbazaar:gemini-key");
  $("#geminiKeyInput").value = "";
  updateApiProviderUI();
  setApiStatus("checking", "Gemini key cleared");
  showToast("Gemini key cleared.");
}

function getInput() {
  return {
    topic: $("#topicInput").value.trim() || categories[state.category].topic,
    tone: $("#toneSelect").value,
    lang: state.language,
    creativity: $("#creativityRange").value
  };
}

function currentTemplate() {
  return categories[state.category].templates[0];
}

function buildLocalPrompt(template = currentTemplate()) {
  const input = getInput();
  const creativityLine = Number(input.creativity) > 3
    ? "Add fresh, uncommon angles and avoid generic wording."
    : "Keep it clear, direct, and usable for a business owner.";
  return `${template.body(input)}\n\nQuality rules:\n- ${creativityLine}\n- Return organized sections.\n- Include editable placeholders.\n- Make the result ready to paste into ChatGPT, Gemini, Claude, or any AI tool.`;
}

function buildImagePrompt() {
  const input = getInput();
  const categoryVisuals = {
    logo: `a clean brand presentation for ${input.topic}, premium logo concept shown on tasteful stationery and app icon mockups, vector-friendly, no readable text`,
    reel: `a cinematic social media reel cover for ${input.topic}, energetic composition, creator economy style, bold visual hook, no readable text`,
    cv: `a polished professional career scene for ${input.topic}, modern desk, resume pages, laptop, confident hiring mood, no readable text`,
    business: `a modern startup concept image for ${input.topic}, founder workspace, product strategy notes, market growth visuals, no readable text`
  };

  return `${categoryVisuals[state.category]}. Style: ${input.tone}, high quality commercial photography, crisp lighting, modern marketplace aesthetic, no watermark, no logos.`;
}

function imageDimensions() {
  const sizes = {
    square: { width: 1024, height: 1024 },
    wide: { width: 1280, height: 720 },
    reel: { width: 720, height: 1280 }
  };
  return sizes[state.imageSize];
}

function renderCategories() {
  categoryGrid.innerHTML = Object.entries(categories).map(([key, category]) => `
    <button class="category-tile ${key === state.category ? "active" : ""}" type="button" data-category="${key}">
      <strong>${category.icon} ${category.name}</strong>
      <span>${category.short}</span>
    </button>
  `).join("");
}

function renderOutput(text = buildLocalPrompt()) {
  $("#outputTitle").textContent = categories[state.category].title;
  promptOutput.textContent = text;
  renderImagePrompt();
}

function renderImagePrompt() {
  const preview = $("#imagePromptPreview");
  if (preview) preview.textContent = buildImagePrompt();
}

function allTemplates() {
  return Object.entries(categories).flatMap(([key, category]) =>
    category.templates.map((template) => ({ ...template, key, category: category.name }))
  );
}

function renderPrompts() {
  const query = $("#searchInput").value.toLowerCase().trim();
  const prompts = allTemplates().filter((item) =>
    [item.title, item.description, item.category, item.body(getInput())].join(" ").toLowerCase().includes(query)
  );

  promptGrid.innerHTML = prompts.map((item) => `
    <article class="prompt-card">
      <div class="prompt-meta">
        <span class="tag">${item.category}</span>
        <span>★ ${item.score} · ${item.uses} uses</span>
      </div>
      <h3>${item.title}</h3>
      <p>${item.description}</p>
      <div class="prompt-preview">${item.body(getInput())}</div>
      <div class="card-footer">
        <button class="secondary-button" type="button" data-copy="${encodeURIComponent(item.body(getInput()))}">Copy</button>
        <button class="secondary-button" type="button" data-save="${encodeURIComponent(item.body(getInput()))}" data-title="${item.title}">Save</button>
      </div>
    </article>
  `).join("") || `<div class="empty-state">No prompt found. Try another keyword.</div>`;
  $("#promptCount").textContent = allTemplates().length;
}

function renderSaved() {
  $("#savedCount").textContent = state.saved.length;
  $("#savedList").innerHTML = state.saved.length
    ? state.saved.map((item, index) => `
      <article class="saved-item">
        <strong>${item.title}</strong>
        <small>${item.date}</small>
        <p>${item.text}</p>
        <button class="secondary-button" type="button" data-copy="${encodeURIComponent(item.text)}">Copy</button>
      </article>
    `).join("")
    : `<div class="empty-state">Saved prompt এখানে দেখা যাবে।</div>`;
}

function persistSaved() {
  localStorage.setItem("promptbazaar:saved", JSON.stringify(state.saved));
  renderSaved();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 1900);
}

async function copyText(text) {
  await navigator.clipboard.writeText(text);
  showToast("Prompt copied.");
}

function savePromptFixed(text, title = categories[state.category].title) {
  state.saved.unshift({
    title,
    text,
    date: new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short" }).format(new Date())
  });
  state.saved = state.saved.slice(0, 12);
  persistSaved();
  showToast("Saved to collection.");
}

function marketplacePromptForAI() {
  const input = getInput();
  return `Generate one premium ready-made AI prompt for the category "${categories[state.category].name}".
Topic: ${input.topic}
Tone: ${input.tone}
Language: ${input.lang}
Creativity level: ${input.creativity}/5
Return only the prompt text. Include clear sections, placeholders, and practical quality rules.`;
}

async function generateWithFreeAI() {
  const local = buildLocalPrompt();
  renderOutput("Generating live AI variation...\n\n" + local);
  const provider = state.geminiKey ? "Gemini" : "Pollinations";
  apiPill.textContent = `${provider} running`;
  setApiStatus("checking", `${provider} text API running...`);
  $("#liveStatus").textContent = `${provider} text API running`;

  if (state.geminiKey) {
    try {
      const text = await generateWithGemini(marketplacePromptForAI());
      renderOutput(text || local);
      apiPill.textContent = "Gemini live";
      setApiStatus("online", "Gemini text API online");
      $("#liveStatus").textContent = "Gemini prompt updated";
      showToast("Gemini generated a fresh prompt.");
      $("#lastUpdated").textContent = new Intl.DateTimeFormat("en", { timeStyle: "medium" }).format(new Date());
      return;
    } catch (error) {
      renderOutput(local);
      apiPill.textContent = "Gemini fallback";
      setApiStatus("offline", "Gemini failed, local fallback used");
      $("#liveStatus").textContent = "Gemini fallback prompt updated";
      showToast("Gemini failed. Local fallback used.");
      $("#lastUpdated").textContent = new Intl.DateTimeFormat("en", { timeStyle: "medium" }).format(new Date());
      return;
    }
  }

  const endpoint = freeTextUrl(marketplacePromptForAI());
  const { controller, timeout } = withTimeout();

  try {
    const response = await fetch(endpoint, { signal: controller.signal });
    if (!response.ok) throw new Error("Free endpoint unavailable");
    const text = (await response.text()).trim();
    renderOutput(text || local);
    apiPill.textContent = "Pollinations live";
    setApiStatus("online", "Text API online");
    $("#liveStatus").textContent = "Pollinations prompt updated";
    showToast("Pollinations generated a fresh prompt.");
  } catch (error) {
    renderOutput(local);
    apiPill.textContent = "Local fallback";
    setApiStatus("offline", "Text API unavailable");
    $("#liveStatus").textContent = "Fallback prompt updated";
    showToast("Pollinations unavailable, local generator used.");
  } finally {
    window.clearTimeout(timeout);
    $("#lastUpdated").textContent = new Intl.DateTimeFormat("en", { timeStyle: "medium" }).format(new Date());
  }
}

async function generateImageWithFreeAPI() {
  const prompt = buildImagePrompt();
  const { width, height } = imageDimensions();
  const seed = Date.now();
  const primaryUrl = freeImageUrl(prompt, width, height, seed);
  const fallbackUrl = freeImageUrlFallback(prompt, width, height, seed);
  const urls = [primaryUrl, fallbackUrl, proxiedImageUrl(fallbackUrl)];
  const preview = document.querySelector(".image-preview");
  const image = $("#generatedImage");
  const placeholder = $("#imagePlaceholder");
  const openLink = $("#openImageLink");
  const imageHelp = $("#imageHelp");
  let imageAttempt = 0;
  let objectUrl = "";

  preview.classList.remove("has-image");
  preview.classList.add("loading");
  placeholder.textContent = state.geminiKey ? "Generating photo with Gemini..." : "Generating photo with Pollinations...";
  openLink.classList.remove("disabled-link");
  openLink.href = primaryUrl;
  imageHelp.textContent = state.geminiKey
    ? "Gemini returns the image directly, so preview blocking should not happen."
    : "No API key needed. If preview is slow, click Open Direct.";
  setApiStatus("checking", state.geminiKey ? "Gemini image API running..." : "Image API running...");
  $("#liveStatus").textContent = state.geminiKey ? "Gemini image API running" : "Pollinations image API running";

  const showImage = (src, directUrl = src) => {
    preview.classList.remove("loading");
    preview.classList.add("has-image");
    openLink.href = directUrl;
    openLink.classList.remove("disabled-link");
    imageHelp.textContent = "Generated with Pollinations no-key image API.";
    setApiStatus("online", "Image API online");
    $("#liveStatus").textContent = "Photo generated";
    $("#lastUpdated").textContent = new Intl.DateTimeFormat("en", { timeStyle: "medium" }).format(new Date());
    showToast("Pollinations generated the photo.");
  };

  image.onload = () => showImage(image.src, image.src.startsWith("blob:") ? primaryUrl : image.src);

  if (state.geminiKey) {
    try {
      const dataUrl = await generateImageWithGemini(prompt);
      openLink.href = dataUrl;
      image.src = dataUrl;
      imageHelp.textContent = "Generated with Gemini image API.";
      setApiStatus("online", "Gemini image API online");
      return;
    } catch (error) {
      placeholder.textContent = "Gemini image failed. Falling back to Pollinations...";
      imageHelp.textContent = "If Gemini image is not enabled for this key/model, Pollinations direct link is still available.";
      setApiStatus("offline", "Gemini image failed, trying fallback");
      openLink.href = primaryUrl;
    }
  }

  async function tryFetchBlob(url) {
    placeholder.textContent = "Preview blocked. Trying browser fetch preview...";
    try {
      const { controller, timeout } = withTimeout(16000);
      const response = await fetch(url, { signal: controller.signal, cache: "no-store" });
      window.clearTimeout(timeout);
      if (!response.ok) throw new Error("Image fetch failed");
      const blob = await response.blob();
      if (!blob.type.startsWith("image/")) throw new Error("Response is not an image");
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      objectUrl = URL.createObjectURL(blob);
      image.src = objectUrl;
    } catch (error) {
      preview.classList.remove("loading", "has-image");
      placeholder.textContent = "Preview blocked. Click Open Direct, then copy/save the image from the new tab.";
      imageHelp.textContent = "No key is needed. Your browser/network is blocking embedded preview, but the direct Pollinations URL is still available.";
      setApiStatus("offline", "Embedded preview blocked");
      $("#liveStatus").textContent = "Open Direct available";
      showToast("Preview blocked. Use Open Direct.");
    }
  }

  image.onerror = () => {
    imageAttempt += 1;
    const nextUrl = urls[imageAttempt];
    if (nextUrl) {
      placeholder.textContent = imageAttempt === 1
        ? "Retrying with simple Pollinations URL..."
        : "Retrying through image preview proxy...";
      image.src = nextUrl;
      return;
    }

    tryFetchBlob(fallbackUrl);
  };

  image.src = primaryUrl;
}

async function checkFreeApiStatus() {
  const provider = state.geminiKey ? "Gemini" : "Pollinations";
  setApiStatus("checking", `Checking ${provider}...`);
  apiPill.textContent = "Checking API";

  if (state.geminiKey) {
    try {
      const text = await generateWithGemini("Reply with exactly: API OK");
      if (!text.trim()) throw new Error("Empty response");
      setApiStatus("online", "Gemini API online");
      apiPill.textContent = "Gemini online";
      showToast("Gemini API is working.");
    } catch (error) {
      setApiStatus("offline", "Gemini check failed");
      apiPill.textContent = "Gemini failed";
      showToast("Gemini check failed. Check/recreate the key.");
    }
    return;
  }

  const { controller, timeout } = withTimeout(8000);

  try {
    const response = await fetch(freeTextUrl("Reply with exactly: API OK"), { signal: controller.signal });
    if (!response.ok) throw new Error("API check failed");
    const text = await response.text();
    if (!text.trim()) throw new Error("Empty response");
    setApiStatus("online", "Pollinations text API online");
    apiPill.textContent = "Free API online";
    showToast("Free API is working.");
  } catch (error) {
    setApiStatus("offline", "API unavailable, fallback ready");
    apiPill.textContent = "Fallback ready";
    showToast("API check failed. Local fallback is ready.");
  } finally {
    window.clearTimeout(timeout);
  }
}

function setCategory(key) {
  state.category = key;
  $("#topicInput").value = categories[key].topic;
  renderCategories();
  renderOutput();
  renderPrompts();
}

function bindEvents() {
  categoryGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (button) setCategory(button.dataset.category);
  });

  document.querySelector(".segmented").addEventListener("click", (event) => {
    const button = event.target.closest("[data-lang]");
    if (!button) return;
    state.language = button.dataset.lang;
    document.querySelectorAll("[data-lang]").forEach((item) => item.classList.toggle("active", item === button));
    renderOutput();
    renderPrompts();
  });

  document.querySelector(".image-size-tabs").addEventListener("click", (event) => {
    const button = event.target.closest("[data-size]");
    if (!button) return;
    state.imageSize = button.dataset.size;
    document.querySelectorAll("[data-size]").forEach((item) => item.classList.toggle("active", item === button));
    renderImagePrompt();
  });

  ["topicInput", "toneSelect", "creativityRange", "searchInput"].forEach((id) => {
    $(`#${id}`).addEventListener("input", () => {
      renderOutput();
      renderPrompts();
      apiPill.textContent = "Local engine";
    });
  });

  $("#generateBtn").addEventListener("click", generateWithFreeAI);
  $("#generateImageBtn").addEventListener("click", generateImageWithFreeAPI);
  $("#checkApiBtn").addEventListener("click", checkFreeApiStatus);
  $("#saveGeminiKeyBtn").addEventListener("click", saveGeminiKey);
  $("#clearGeminiKeyBtn").addEventListener("click", clearGeminiKey);
  $("#shuffleBtn").addEventListener("click", () => {
    const templates = categories[state.category].templates;
    const template = templates[Math.floor(Math.random() * templates.length)];
    renderOutput(buildLocalPrompt(template));
    showToast(`${template.title} loaded.`);
  });

  $("#copyOutputBtn").addEventListener("click", () => copyText(promptOutput.textContent));
  $("#saveOutputBtn").addEventListener("click", () => savePromptFixed(promptOutput.textContent));
  $("#clearSavedBtn").addEventListener("click", () => {
    state.saved = [];
    persistSaved();
    showToast("Saved list cleared.");
  });

  document.body.addEventListener("click", (event) => {
    const copyButton = event.target.closest("[data-copy]");
    const saveButton = event.target.closest("[data-save]");
    if (copyButton) copyText(decodeURIComponent(copyButton.dataset.copy));
    if (saveButton) savePromptFixed(decodeURIComponent(saveButton.dataset.save), saveButton.dataset.title);
  });

  $("#themeToggle").addEventListener("click", () => {
    const isDark = document.documentElement.dataset.theme === "dark";
    document.documentElement.dataset.theme = isDark ? "" : "dark";
    $("#themeToggle").textContent = isDark ? "☾" : "☀";
  });
}

function init() {
  renderCategories();
  renderOutput();
  renderPrompts();
  renderSaved();
  updateApiProviderUI();
  bindEvents();
}

init();
