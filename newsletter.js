/* From Bed to Bar newsletter.
   One config for every page. Do not copy the form id into HTML files.
   Posts to the live Kit form "From Bed to Bar Newsletter".
   Double opt-in is on. Kit sends people to /thank-you, then to /herb-hub after they confirm.
   ck.js is loaded once per page, async, and only when a mount is present.
   Analytics embeds stay off. */
(function () {
  var CONFIG = {
    formId: "9503567",
    uid: "08e54ce9b8",
    action: "https://app.kit.com/forms/9503567/subscriptions",
    redirectUrl: "https://frombedtobar.com/thank-you",
    ckjs: "https://f.convertkit.com/ckjs/ck.5.js"
  };

  var OPTIONS = {
    settings: {
      after_subscribe: {
        action: "redirect",
        success_message: "Success! Now check your email to confirm your subscription.",
        redirect_url: CONFIG.redirectUrl
      },
      analytics: {
        google: null,
        fathom: null,
        facebook: null,
        segment: null,
        pinterest: null,
        sparkloop: null,
        googletagmanager: null
      },
      recaptcha: { enabled: false },
      return_visitor: { action: "show", custom_content: "" },
      powered_by: {
        show: true,
        url: "https://kit.com/features/forms?utm_campaign=poweredby&utm_content=form&utm_medium=referral&utm_source=dynamic"
      }
    },
    version: "5"
  };

  function el(tag, className, attrs) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        node.setAttribute(key, attrs[key]);
      });
    }
    return node;
  }

  function buildForm(submitLabel, inputId) {
    var form = el("form", "seva-form formkit-form", {
      action: CONFIG.action,
      method: "post",
      "data-sv-form": CONFIG.formId,
      "data-uid": CONFIG.uid,
      "data-format": "inline",
      "data-version": "5",
      "data-options": JSON.stringify(OPTIONS)
    });

    var wrap = el("div", null, { "data-style": "clean" });
    var errors = el("ul", "formkit-alert formkit-alert-error", {
      "data-element": "errors",
      "data-group": "alert"
    });

    var fields = el("div", "seva-fields formkit-fields", {
      "data-element": "fields",
      "data-stacked": "false"
    });
    var field = el("div", "formkit-field");

    var label = el("label", "newsletter-visually-hidden");
    label.htmlFor = inputId;
    label.textContent = "Email address";

    var input = el("input", "formkit-input", {
      id: inputId,
      name: "email_address",
      type: "email",
      placeholder: "Email address",
      "aria-label": "Email address",
      autocomplete: "email",
      inputmode: "email",
      maxlength: "200",
      required: ""
    });

    var button = el("button", "formkit-submit", {
      type: "submit",
      "data-element": "submit"
    });
    var spinner = el("div", "formkit-spinner", { "aria-hidden": "true" });
    spinner.appendChild(document.createElement("div"));
    spinner.appendChild(document.createElement("div"));
    spinner.appendChild(document.createElement("div"));
    var buttonText = document.createElement("span");
    buttonText.textContent = submitLabel;
    button.appendChild(spinner);
    button.appendChild(buttonText);

    field.appendChild(label);
    field.appendChild(input);
    fields.appendChild(field);
    fields.appendChild(button);

    var powered = el("div", "formkit-powered-by-convertkit-container");
    var poweredLink = el("a", "formkit-powered-by-convertkit", {
      href: OPTIONS.settings.powered_by.url,
      "data-element": "powered-by",
      "data-variant": "dark",
      target: "_blank",
      rel: "nofollow noopener"
    });
    poweredLink.textContent = "Built with Kit";
    powered.appendChild(poweredLink);

    wrap.appendChild(errors);
    wrap.appendChild(fields);
    wrap.appendChild(powered);
    form.appendChild(wrap);
    return form;
  }

  function loadKit() {
    if (document.querySelector('script[src="' + CONFIG.ckjs + '"]')) return;
    var script = document.createElement("script");
    script.src = CONFIG.ckjs;
    script.async = true;
    script.crossOrigin = "anonymous";
    document.body.appendChild(script);
  }

  function mountAll() {
    var mounts = document.querySelectorAll("[data-newsletter] .newsletter-mount");
    if (!mounts.length) return;

    Array.prototype.forEach.call(mounts, function (mount) {
      if (mount.querySelector("form")) return;
      var section = mount.closest("[data-newsletter]");
      var placement = section.getAttribute("data-newsletter") || "footer";
      var label = mount.getAttribute("data-submit-label") || "Subscribe";
      mount.appendChild(buildForm(label, "newsletter-email-" + placement));
    });

    loadKit();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountAll);
  } else {
    mountAll();
  }
})();
