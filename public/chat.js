new window.EventSource('/sse').onmessage=function(event){
    window.messages.innerHtml+=`<p>${event.data}</p>`;
}
window.form.addEventListener('submit', function(event) {
  event.preventDefault();

  window.fetch(`/chat?message=${window.input.value}`);
  window.input.value = '';
})

