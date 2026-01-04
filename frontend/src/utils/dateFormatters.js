// utils/dateFormatters.js
export const formatTallyDate = (iso) => {
  if (!iso) return "";
  const d = new Date(iso);
  return d
    .toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "2-digit",
    })
    .replace(/ /g, "-");
};

export const formatWeekday = (iso) => {
  if (!iso) return "";
  return new Intl.DateTimeFormat("en-US", { weekday: "long" }).format(
    new Date(iso)
  );
};


// // utils/dateFormatters.js
// export const formatTallyDate = (ddmmyyyy) => {
//   if (!ddmmyyyy) return "";

//   const [dd, mm, yyyy] = ddmmyyyy.split("-");
//   if (!dd || !mm || !yyyy) return "";

//   const date = new Date(`${yyyy}-${mm}-${dd}`);
//   if (isNaN(date.getTime())) return "";

//   return date.toLocaleDateString("en-GB", {
//     day: "numeric",
//     month: "short",
//     year: "2-digit",
//   }).replace(/ /g, "-");
// };

// export const formatWeekday = (ddmmyyyy) => {
//   if (!ddmmyyyy) return "";
//   const [dd, mm, yyyy] = ddmmyyyy.split("-");
//   const date = new Date(`${yyyy}-${mm}-${dd}`);
//   return isNaN(date) ? "" : date.toLocaleDateString("en-US", { weekday: "long" });
// };

const handleKeyNav = (e, fieldName) => {
  const taxFields =
    formData.taxType === "cgst_sgst"
      ? ["cgst", "sgst", "narration"]
      : ["igst", "narration"];

  const index = taxFields.indexOf(fieldName);

  if (e.key === "Enter" && index < taxFields.length - 1) {
    const next = taxFields[index + 1];
    refs[next]?.current?.focus();
  }

  if (e.key === "Backspace" && !formData[fieldName] && index > 0) {
    const prev = taxFields[index - 1];
    refs[prev]?.current?.focus();
  }
};
