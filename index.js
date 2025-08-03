(function() {
  function dec2bin(dec) {
    return (dec >>> 0).toString(2);
  }

  function binaryToFishLan(binaryString) {
    const res = [];

    for (let i = 0; i < binaryString.length; i++) {
      const char  = parseInt(binaryString[i], 10);

      if (char === 1) {
        res.push('Буль');
      } else {
        res.push('буль');
      }
    }

    return res.join('-');
  }

  function textToFishLan(text) {
    const resWords = [];
    const words = text.split(' ');

    words.forEach(function(word) {
      let res = '';

      for (let i = 0; i < word.length; i++) {
        const letter = word.charCodeAt(i);
        res = res.length === 0 ?
          res + binaryToFishLan(dec2bin(letter)) :
          res + '|' + binaryToFishLan(dec2bin(letter));
      }

      if (res.length) {
        resWords.push(res);
      }
    });

    return resWords.join(' ');
  }

  function fishLanToText(text) {
    const resWords = [];
    const words = text.split(' ');

    words.forEach(function(word) {
      let res = [];

      const letters = word.split('|');

      for (let i = 0; i < letters.length; i++) {
        let letter = '';

        letters[i].split('-').forEach(function(sound) {
          if (sound === 'Буль') {
            letter = letter + '1';
          } else {
            letter = letter + '0';
          }
        });

        res.push(String.fromCharCode(parseInt(letter, 2)));
      }

      if (res.length) {
        resWords.push(res.join(''));
      }
    });

    return resWords.join(' ');
  }

  const titleH1 = document.getElementById('titleH1');
  const textarea = document.getElementById('inputText');
  const output = document.getElementById('output');

  const translateBtn = document.getElementById('translateBtn');
  const revertBtn = document.getElementById('revertBtn');

  let revert = false;

  translateBtn.addEventListener('click', () => {
    const input = textarea.value;

    if (revert) {
      output.textContent = fishLanToText(input);
    } else {
      output.textContent = textToFishLan(input);
    }
  });

  revertBtn.addEventListener('click', () => {
    revert = !revert;

    if (revert) {
      titleH1.textContent = 'Буль-буль на Common';
    } else {
      titleH1.textContent = 'Common на Буль-буль';
    }
  });
})();
