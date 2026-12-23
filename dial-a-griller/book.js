/* Booking form: builds a WhatsApp message and opens wa.me/264814227876. */
(function () {
  var form = document.getElementById('booking-form');
  if (!form) return;
  var status = document.getElementById('form-status');
  var WA_NUMBER = '264814227876';

  function formatDate(value) {
    if (!value) return '';
    var parts = value.split('-');
    if (parts.length !== 3) return value;
    var d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    if (isNaN(d.getTime())) return value;
    var days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    var months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    return days[d.getDay()] + ', ' + d.getDate() + ' ' + months[d.getMonth()] + ' ' + d.getFullYear();
  }

  function buildMessage(data) {
    var guests = Number(data.guests);
    var lines = [
      'Hi Dial a Griller, I would like to book you.',
      '',
      'Name: ' + data.name,
      'Date: ' + formatDate(data.date),
      'Guests: ' + guests + (guests === 1 ? ' guest' : ' guests'),
      'Location: ' + data.location,
      'Occasion: ' + (data.occasion || 'Not specified'),
      '',
      'Please let me know if you can make it and what the next step is.'
    ];
    return lines.join('\n');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var name = form.name.value.trim();
    var date = form.date.value;
    var guests = form.guests.value.trim();
    var location = form.location.value.trim();
    var occasion = form.occasion.value;

    var firstBad = null;
    if (!name) firstBad = form.name;
    else if (!date) firstBad = form.date;
    else if (!guests || Number(guests) < 1) firstBad = form.guests;
    else if (!location) firstBad = form.location;

    if (firstBad) {
      status.textContent = 'Please fill in your name, the date, the number of guests and the location.';
      firstBad.focus();
      return;
    }

    var url = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(buildMessage({
      name: name,
      date: date,
      guests: guests,
      location: location,
      occasion: occasion
    }));

    status.textContent = '';
    var note = document.createElement('span');
    note.appendChild(document.createTextNode('Opening WhatsApp in a new tab. If nothing opens, '));
    var link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener';
    link.textContent = 'tap here to open the chat';
    note.appendChild(link);
    note.appendChild(document.createTextNode('.'));
    status.appendChild(note);

    var win = window.open(url, '_blank', 'noopener');
    if (win) {
      window.setTimeout(function () { try { win.opener = null; } catch (err) {} }, 0);
    } else {
      window.location.href = url;
    }
  });
})();
