"use strict";
require("../common/vendor.js");
function formatRelativeTime(timestamp) {
  const now = Date.now();
  const diff = now - timestamp;
  if (diff < 0 || isNaN(timestamp))
    return null;
  const MINUTE = 60 * 1e3;
  const HOUR = 60 * MINUTE;
  const DAY = 24 * HOUR;
  const MONTH = 30 * DAY;
  const THREE_MONTHS = 3 * MONTH;
  if (diff < MINUTE) {
    return "一分钟";
  } else if (diff < HOUR) {
    return `${Math.floor(diff / MINUTE)}分钟`;
  } else if (diff < DAY) {
    return `${Math.floor(diff / HOUR)}小时`;
  } else if (diff < MONTH) {
    return `${Math.floor(diff / DAY)}天`;
  } else if (diff < THREE_MONTHS) {
    return `${Math.floor(diff / MONTH)}月`;
  } else {
    return null;
  }
}
exports.formatRelativeTime = formatRelativeTime;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/common.js.map
