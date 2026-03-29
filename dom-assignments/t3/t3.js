const target = document.getElementById('target');

const userAgent = navigator.userAgent;

let browserName = 'Tuntematon selain';
let browserVersion = 'Tuntematon versio';

if (userAgent.includes('Chrome') && !userAgent.includes('Edg')) {
  browserName = 'Google Chrome';
  browserVersion = userAgent.split('Chrome/')[1].split(' ')[0].split('.')[0];
} else if (userAgent.includes('Firefox')) {
  browserName = 'Mozilla Firefox';
  browserVersion = userAgent.split('Firefox/')[1].split('.')[0];
} else if (userAgent.includes('Edg')) {
  browserName = 'Microsoft Edge';
  browserVersion = userAgent.split('Edg/')[1].split('.')[0];
} else if (userAgent.includes('Safari') && !userAgent.includes('Chrome')) {
  browserName = 'Safari';
  browserVersion = userAgent.split('Version/')[1].split('.')[0];
}

let osName = 'Tuntematon käyttöjärjestelmä';

if (userAgent.includes('Windows')) {
  osName = 'Windows';
} else if (userAgent.includes('Mac OS')) {
  osName = 'macOS';
} else if (userAgent.includes('Linux')) {
  osName = 'Linux';
} else if (userAgent.includes('Android')) {
  osName = 'Android';
} else if (userAgent.includes('iPhone') || userAgent.includes('iPad')) {
  osName = 'iOS';
}

const screenWidth = screen.width;
const screenHeight = screen.height;

const availWidth = screen.availWidth;
const availHeight = screen.availHeight;

const now = new Date();

const dateText = now.toLocaleDateString('fi-FI', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

const timeText = now.toLocaleTimeString('fi-FI', {
  hour: '2-digit',
  minute: '2-digit',
});

const p1 = document.createElement('p');
p1.textContent = `Selain: ${browserName}, versio ${browserVersion}`;

const p2 = document.createElement('p');
p2.textContent = `Käyttöjärjestelmä: ${osName}`;

const p3 = document.createElement('p');
p3.textContent = `Näytön koko: ${screenWidth} x ${screenHeight}`;

const p4 = document.createElement('p');
p4.textContent = `Käytettävissä oleva selainalue: ${availWidth} x ${availHeight}`;

const p5 = document.createElement('p');
p5.textContent = `Päivämäärä: ${dateText}`;

const p6 = document.createElement('p');
p6.textContent = `Aika: ${timeText}`;

target.appendChild(p1);
target.appendChild(p2);
target.appendChild(p3);
target.appendChild(p4);
target.appendChild(p5);
target.appendChild(p6);
