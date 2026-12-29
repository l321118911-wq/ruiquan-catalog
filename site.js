// 只读取联系页中的公开渠道。提交时生成本地草稿，由访客决定是否使用外部应用。
const form = document.querySelector("form");
if (form) {
  const email = document.querySelector("#email").textContent.trim();
  const whatsapp = document.querySelector("#wa").href;
  const product = document.querySelector("#product");
  product.value = (new URLSearchParams(location.search).get("product") || "").slice(0,150);
  const draft = document.querySelector("#draft");
  for (const input of form.querySelectorAll("[required]")) {
    input.addEventListener("input", () => {
      draft.hidden=true;
      input.setCustomValidity(input.value.trim() ? "" : "Please enter a value.");
    });
  }
  form.addEventListener("submit", event => {
    event.preventDefault();
    for (const input of form.querySelectorAll("[required]")) {
      if(!input.value.trim()){
        input.setCustomValidity("Please enter a value.");
        input.reportValidity();
        return;
      }
    }
    const message = Array.from(form.querySelectorAll("[required]"), el =>
      el.parentElement.firstChild.textContent + ": " + el.value.trim()).join("\n");
    draft.hidden=false;
    draft.querySelector("textarea").value=message;
    draft.querySelector("p").textContent=email ? "Review your draft before sending." : "Copy this draft. Contact details are pending and nothing has been sent.";
    if(email) {
      const link=draft.querySelector("a");
      link.href="mailto:"+email+"?subject="+encodeURIComponent("Trade enquiry — "+product.value)+"&body="+encodeURIComponent(message);
      link.hidden=false;
    }
    const wa = document.querySelector("#send-wa");
    wa.href=whatsapp+"?text="+encodeURIComponent("RUIQUAN trade enquiry\n"+message);
    wa.hidden=false;
    draft.querySelector("textarea").focus();
  });
}
