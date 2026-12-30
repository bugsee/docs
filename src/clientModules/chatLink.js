// Footer "Chat" link (className bs-toggle-chat): opens the support chat. If the chat is not available
// (blocked, still loading, offline) the link does what it always did and goes to its href.
import {openSupportChat} from './supportChat';

let bound = false;

export function onRouteDidUpdate() {
  if (typeof window === 'undefined' || bound) return;
  bound = true;
  // One listener on the document: the footer is re-rendered on navigation, links come and go
  document.addEventListener('click', function (e) {
    var link = e.target && e.target.closest ? e.target.closest('.bs-toggle-chat') : null;
    if (link && openSupportChat()) {
      e.preventDefault();
    }
  });
}
