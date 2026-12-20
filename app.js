const letters = (text) => [...text].map((letter) => ['Key' + letter, letter]);
const symbols = [
  ['Backquote', '`', '~'], ['Minus', '-', '_'], ['Equal', '=', '+'],
  ['BracketLeft', '[', '{'], ['BracketRight', ']', '}'], ['Backslash', '\\', '|'],
  ['Semicolon', ';', ':'], ['Quote', "'", '"'], ['Comma', ',', '<'],
  ['Period', '.', '>'], ['Slash', '/', '?']
];
const numberKeys = [...'1234567890'].map((value, index) => ['Digit' + value, value, '!@#$%^&*()'[index]]);
const functions = Array.from({ length: 12 }, (_, i) => ['F' + (i + 1), 'F' + (i + 1)]);
const num = (value) => ['Numpad' + value, String(value)];
const rows = [
  [
    [['Escape', 'Esc'], [null, '', '', .6], ...functions.slice(0, 4), [null, '', '', .4],
      ...functions.slice(4, 8), [null, '', '', .4], ...functions.slice(8)],
    [['PrintScreen', 'PrtSc'], ['ScrollLock', 'ScrLk'], ['Pause', 'Pause']], []
  ],
  [
    [symbols[0], ...numberKeys, ...symbols.slice(1, 3), ['Backspace', '退格', '', 2]],
    [['Insert', 'Ins'], ['Home', 'Home'], ['PageUp', 'PgUp']],
    [['NumLock', 'Num'], ['NumpadDivide', '/'], ['NumpadMultiply', '*'], ['NumpadSubtract', '-']]
  ],
  [
    [['Tab', 'Tab', '', 1.5], ...letters('QWERTYUIOP'), ...symbols.slice(3, 5), [...symbols[5], 1.5]],
    [['Delete', 'Del'], ['End', 'End'], ['PageDown', 'PgDn']],
    [num(7), num(8), num(9), ['NumpadAdd', '+']]
  ],
  [
    [['CapsLock', 'Caps', '', 1.75], ...letters('ASDFGHJKL'), ...symbols.slice(6, 8), ['Enter', 'Enter', '', 2.25]],
    [], [num(4), num(5), num(6), [null]]
  ],
  [
    [['ShiftLeft', 'Shift', '', 2.25], ...letters('ZXCVBNM'), ...symbols.slice(8), ['ShiftRight', 'Shift', '', 2.75]],
    [[null], ['ArrowUp', '↑'], [null]], [num(1), num(2), num(3), ['NumpadEnter', 'Enter']]
  ],
  [
    [['ControlLeft', 'Ctrl', '', 1.25], ['MetaLeft', '⊞', '', 1.25], ['AltLeft', 'Alt', '', 1.25],
      ['Space', '空格', '', 6.25], ['AltRight', 'Alt', '', 1.25], ['MetaRight', '⊞', '', 1.25],
      ['ContextMenu', '菜单', '', 1.25], ['ControlRight', 'Ctrl', '', 1.25]],
    [['ArrowLeft', '←'], ['ArrowDown', '↓'], ['ArrowRight', '→']],
    [['Numpad0', '0', '', 2], ['NumpadDecimal', '.'], [null]]
  ]
];

const words = [
  ['你好', 'ni hao'], ['小松鼠', 'xiao song shu'], ['松林', 'song lin'], ['小鸟', 'xiao niao'],
  ['月亮', 'yue liang'], ['蝴蝶', 'hu die'], ['树叶', 'shu ye'], ['阳光', 'yang guang'],
  ['小溪', 'xiao xi'], ['花朵', 'hua duo'], ['蘑菇', 'mo gu'], ['星星', 'xing xing'],
  ['白云', 'bai yun'], ['彩虹', 'cai hong'], ['青蛙', 'qing wa'], ['荷花', 'he hua'],
  ['谢谢', 'xie xie'], ['再见', 'zai jian'], ['小兔子', 'xiao tu zi'], ['春天', 'chun tian']
];
const labels = { pinyin: '拼音词语', hanzi: '中文输入', letters: '26 个字母', basic: '字母与符号', full: '全键盘' };
const languageModes = { zh: ['pinyin', 'hanzi'], en: ['letters', 'basic', 'full'] };
const lastModes = { zh: 'pinyin', en: 'letters' };
const allEntries = rows.flat(2).filter(([code]) => code);
const systemKeys = new Set(['MetaLeft', 'MetaRight', 'PrintScreen']);
const modifierCodes = new Set(['ShiftLeft', 'ShiftRight', 'ControlLeft', 'ControlRight', 'AltLeft', 'AltRight']);
const fingerNames = { thumb: '拇指', index: '食指', middle: '中指', ring: '无名指', little: '小指' };
const handNames = { left: '左手', right: '右手' };
const fingerZones = {
  left: {
    little: 'KeyQ KeyA KeyZ Digit1 Backquote Escape Tab CapsLock ShiftLeft ControlLeft F1',
    ring: 'KeyW KeyS KeyX Digit2 F2',
    middle: 'KeyE KeyD KeyC Digit3 F3',
    index: 'KeyR KeyT KeyF KeyG KeyV KeyB Digit4 Digit5 F4 F5',
    thumb: 'AltLeft MetaLeft'
  },
  right: {
    index: 'KeyY KeyU KeyH KeyJ KeyN KeyM Digit6 Digit7 F6 F7 ArrowLeft Insert Delete NumLock Numpad7 Numpad4 Numpad1',
    middle: 'KeyI KeyK Comma Digit8 F8 Home End ArrowUp ArrowDown NumpadDivide Numpad8 Numpad5 Numpad2 NumpadDecimal',
    ring: 'KeyO KeyL Period Digit9 F9 PageUp PageDown ArrowRight NumpadMultiply Numpad9 Numpad6 Numpad3',
    little: 'KeyP Semicolon Slash Digit0 F10 F11 F12 Minus Equal BracketLeft BracketRight Backslash Quote Backspace Enter ShiftRight ControlRight ContextMenu PrintScreen ScrollLock Pause NumpadSubtract NumpadAdd NumpadEnter',
    thumb: 'Space AltRight MetaRight Numpad0'
  }
};
const fingerByKey = new Map(Object.entries(fingerZones).flatMap(([hand, zones]) =>
  Object.entries(zones).flatMap(([digit, codes]) => codes.split(' ').map((code) => [code, { hand, digit }]))
));
const homeKeys = {
  left: { little: 'KeyA', ring: 'KeyS', middle: 'KeyD', index: 'KeyF', thumb: 'Space' },
  right: { little: 'Semicolon', ring: 'KeyL', middle: 'KeyK', index: 'KeyJ', thumb: 'Space' },
  numpad: { little: 'NumpadAdd', ring: 'Numpad6', middle: 'Numpad5', index: 'Numpad4', thumb: 'Numpad0' }
};
// Coordinates for a left hand. The right-hand diagram mirrors the same joints.
const restingDigits = {
  little: { joint: [-23, -3], tip: [-33, -21] },
  ring: { joint: [-11, -8], tip: [-17, -30] },
  middle: { joint: [3, -9], tip: [2, -33] },
  index: { joint: [17, -7], tip: [20, -27] }
};
const alphabetCompletedKey = 'alphabet-first-round-completed';
const keyEls = new Map();
const $ = (id) => document.getElementById(id);
const keyboard = $('keyboard');
const practice = document.querySelector('.practice');
const speech = document.querySelector('.speech');
const modeButtons = [...document.querySelectorAll('[data-mode]')];
const languageButtons = [...document.querySelectorAll('[data-language]')];
const hanziInput = $('hanzi-input');
let mode;
let language;
let chunks;
let total;
let chunkIndex;
let stepIndex;
let correct;
let misses;
let wrongKey;
let wrongTimeout;
let composedKeys = '';
let acceptedHanzi = '';
let lastInputKey;

const handShape = $('hand-shape');
const handDiagrams = [...document.querySelectorAll('[data-hand]')];
for (const diagram of handDiagrams) diagram.prepend(handShape.content.cloneNode(true));

for (const row of rows) {
  const rowEl = document.createElement('div');
  rowEl.className = 'key-row';
  for (const group of row) {
    const groupEl = document.createElement('div');
    groupEl.className = 'cluster';
    groupEl.style.gridTemplateColumns = group.map(([, , , width = 1]) => `${width}fr`).join(' ');
    for (const [code, label, shifted] of group) {
      const cell = document.createElement('div');
      if (code) {
        cell.className = 'key';
        if (shifted) {
          const alternate = document.createElement('small');
          alternate.textContent = shifted;
          cell.append(alternate);
        }
        cell.append(label);
        keyEls.set(code, cell);
      }
      groupEl.append(cell);
    }
    rowEl.append(groupEl);
  }
  keyboard.append(rowEl);
}

const motions = ['left', 'right'].map((side) => {
  const marker = $('hand-motion').content.firstElementChild.cloneNode(true);
  const hand = marker.querySelector('.moving-hand');
  const palm = marker.querySelector('.moving-palm');
  const digits = Object.fromEntries(Object.keys(restingDigits).map((digit) => {
    const group = document.createElementNS(marker.namespaceURI, 'g');
    group.setAttribute('class', 'moving-digit');
    group.dataset.digit = digit;
    const paths = ['outline', 'fill'].map((part) => {
      const path = document.createElementNS(marker.namespaceURI, 'path');
      path.setAttribute('class', `moving-digit-${part}`);
      group.append(path);
      return path;
    });
    hand.insertBefore(group, palm);
    return [digit, { group, paths }];
  }));
  keyboard.append(marker);
  marker.removeAttribute('hidden');
  return { marker, hand, palm, digits, side };
});

function digitPath([jointX, jointY], [tipX, tipY]) {
  const bendX = jointX + (tipX - jointX) * .48;
  const bendY = Math.min(jointY - 5, (jointY + tipY) / 2);
  return `M ${jointX} ${jointY} Q ${bendX} ${bendY} ${tipX} ${tipY}`;
}

function positionHand(motion) {
  const area = keyboard.getBoundingClientRect();
  const anchor = keyEls.get(homeKeys[motion.side].middle);
  const handScale = Math.min(1, anchor.getBoundingClientRect().height / 42);
  const direction = motion.side === 'left' ? 1 : -1;
  const keyPoint = (key) => {
    const rect = key.getBoundingClientRect();
    return [rect.left - area.left + rect.width * .74, rect.top - area.top + rect.height * .73];
  };
  const [middleX] = keyPoint(anchor);
  const [ringX] = keyPoint(keyEls.get(homeKeys[motion.side].ring));
  const space = keyEls.get('Space').getBoundingClientRect();
  const originX = (middleX + ringX) / 2;
  const originY = space.top - area.top + space.height * .30;
  motion.hand.setAttribute('transform', `translate(${originX} ${originY}) scale(${direction * handScale} ${handScale})`);
  motion.geometry = { originX, originY, direction, handScale };
  for (const [digit, diagram] of Object.entries(motion.digits)) {
    const { joint } = restingDigits[digit];
    const [x, y] = keyPoint(keyEls.get(homeKeys[motion.side][digit]));
    const tip = [(x - originX) / (direction * handScale), (y - originY) / handScale];
    for (const path of diagram.paths) path.setAttribute('d', digitPath(joint, tip));
  }
}

function repositionMotions() {
  for (const motion of motions) positionHand(motion);
  if (chunks) highlight(mode === 'hanzi' && chunks[chunkIndex] ? hanziKey(chunks[chunkIndex]) : activeStep());
}

new ResizeObserver(repositionMotions).observe(keyboard);
repositionMotions();

function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function keyStep(code, label) {
  return { code, label, special: label.length > 1 || code.startsWith('Arrow') };
}

function pinyinStep(char) {
  return char === ' ' ? keyStep('Space', '空格') : keyStep('Key' + char.toUpperCase(), char);
}

function makeLesson() {
  if (language === 'zh') {
    const selection = shuffle(words).slice(0, 6);
    return selection.map(([title, pinyin]) => ({
      title,
      pinyin,
      steps: mode === 'hanzi' ? [...title].map((label) => ({ label })) : [...pinyin].map(pinyinStep)
    }));
  }
  const alphabet = letters('ABCDEFGHIJKLMNOPQRSTUVWXYZ').map(([code, label]) => keyStep(code, label));
  const punctuation = symbols.slice(6).concat([symbols[1]]).flatMap(([code, label, shifted]) => [
    { ...keyStep(code, label), shift: false }, { ...keyStep(code, shifted), shift: true }
  ]);
  const pool = {
    letters: alphabet,
    basic: [...alphabet, ...punctuation, keyStep('Space', '空格')],
    full: allEntries.filter(([code]) => !systemKeys.has(code)).flatMap(([code, label, shifted]) =>
      shifted ? [{ ...keyStep(code, label), shift: false }, { ...keyStep(code, shifted), shift: true }] : [keyStep(code, label)]
    )
  }[mode];
  const size = mode === 'full' ? 8 : 9;
  const ordered = mode === 'letters' && localStorage.getItem(alphabetCompletedKey) !== '1' ? pool : shuffle(pool);
  return Array.from({ length: Math.ceil(ordered.length / size) }, (_, i) => ({
    title: mode === 'letters' ? '字母练习' : mode === 'basic' ? '字母与标点' : '按键练习',
    steps: ordered.slice(i * size, (i + 1) * size)
  }));
}

function activeStep() {
  return chunks[chunkIndex]?.steps[stepIndex];
}

function hanziKey(group) {
  const remaining = group.pinyin.split(' ').slice(stepIndex).join('');
  if (remaining.startsWith(composedKeys)) {
    const next = remaining[composedKeys.length];
    return next ? pinyinStep(next) : pinyinStep(' ');
  }
  return null;
}

function formatStep(step) {
  const sides = { Left: '左 ', Right: '右 ' };
  if (modifierCodes.has(step.code)) return sides[step.code.endsWith('Left') ? 'Left' : 'Right'] + step.label;
  if (step.code.startsWith('Numpad')) return '小键盘 ' + step.label;
  return step.shift ? `Shift + ${keyEls.get(step.code).lastChild.textContent}` : step.label;
}

function setTip(text, error = false) {
  $('tip').textContent = text;
  speech.classList.toggle('error', error);
}

function updateStats() {
  $('accuracy').textContent = correct + misses ? Math.round(correct * 100 / (correct + misses)) + '%' : '—';
  $('errors').textContent = misses;
}

function clearWrong() {
  clearTimeout(wrongTimeout);
  wrongKey?.classList.remove('wrong');
  wrongKey = null;
}

function render() {
  const group = chunks[chunkIndex];
  const target = activeStep();
  $('progress-text').textContent = `${correct} / ${total}`;
  $('progress-fill').style.width = `${correct * 100 / total}%`;
  $('progress').setAttribute('aria-valuemax', total);
  $('progress').setAttribute('aria-valuenow', correct);
  $('prompt-title').textContent = group?.title ?? '本轮完成';
  $('sequence').replaceChildren(...(group?.steps ?? []).map((step, index) => {
    const token = document.createElement('span');
    token.className = 'step';
    token.classList.toggle('done', index < stepIndex);
    token.classList.toggle('current', index === stepIndex);
    token.classList.toggle('special', step.special || mode === 'hanzi');
    token.textContent = mode === 'hanzi' ? group.pinyin.split(' ')[index] : step.label;
    return token;
  }));
  $('sequence').hidden = !target;
  hanziInput.hidden = mode !== 'hanzi' || !target;
  $('instruction').textContent = target
    ? mode === 'hanzi' ? '切换到中文输入法，输入上方词语' : `请按 ${formatStep(target)}`
    : mode === 'hanzi' ? `正确输入 ${correct} 个汉字` : `正确输入 ${correct} 次`;
  $('next').hidden = Boolean(target);
  highlight(mode === 'hanzi' && group ? hanziKey(group) : target);
  updateStats();
}

function highlight(target) {
  const finger = fingerByKey.get(target?.code);
  const shiftCode = target?.shift ? finger.hand === 'left' ? 'ShiftRight' : 'ShiftLeft' : undefined;
  const shiftFinger = fingerByKey.get(shiftCode);
  for (const [code, cell] of keyEls) {
    cell.classList.toggle('target', code === target?.code || code === shiftCode);
  }
  for (const motion of motions) {
    for (const [digit, diagram] of Object.entries(motion.digits)) {
      for (const animation of diagram.animations || []) animation.cancel();
      diagram.group.classList.toggle('is-active',
        (finger?.hand === motion.side && finger.digit === digit) ||
        (shiftFinger?.hand === motion.side && shiftFinger.digit === digit));
      const selectedCode = finger?.hand === motion.side && finger.digit === digit ? target?.code
        : shiftFinger?.hand === motion.side && shiftFinger.digit === digit ? shiftCode : null;
      if (selectedCode && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const destination = keyEls.get(selectedCode).getBoundingClientRect();
        const area = keyboard.getBoundingClientRect();
        const { originX, originY, direction, handScale } = motion.geometry;
        const x = (destination.left - area.left + destination.width * .74 - originX) / (direction * handScale);
        const y = (destination.top - area.top + destination.height * .73 - originY) / handScale;
        const rest = diagram.paths[0].getAttribute('d');
        const joint = restingDigits[digit].joint;
        const hover = digitPath(joint, [x, y - 4]);
        const press = digitPath(joint, [x, y + 2]);
        const frame = (shape, offset) => ({ d: `path("${shape}")`, offset });
        diagram.animations = diagram.paths.map((path) => path.animate([
          frame(rest, 0), frame(rest, .14), frame(hover, .45), frame(press, .58),
          frame(hover, .72), frame(rest, 1)
        ], { duration: 1800, iterations: Infinity, easing: 'ease-in-out' }));
      }
    }
  }
  for (const diagram of handDiagrams) {
    const hand = diagram.dataset.hand;
    const active = finger?.hand === hand ? finger : shiftFinger?.hand === hand ? shiftFinger : null;
    for (const path of diagram.querySelectorAll('[data-digit]')) {
      path.classList.toggle('is-active', path.dataset.digit === active?.digit);
    }
  }
  $('finger-tip').textContent = finger
    ? handNames[finger.hand] + fingerNames[finger.digit] + (shiftFinger ? '，' + handNames[shiftFinger.hand] + '小指按 Shift' : '')
    : '';
}

function start(nextMode) {
  mode = nextMode;
  language = languageModes.zh.includes(mode) ? 'zh' : 'en';
  lastModes[language] = mode;
  hanziInput.value = acceptedHanzi = composedKeys = '';
  lastInputKey = undefined;
  chunks = makeLesson();
  total = chunks.reduce((count, group) => count + group.steps.length, 0);
  chunkIndex = stepIndex = correct = misses = 0;
  clearWrong();
  for (const button of languageButtons) button.setAttribute('aria-pressed', button.dataset.language === language);
  for (const button of modeButtons) {
    button.hidden = !languageModes[language].includes(button.dataset.mode);
    button.setAttribute('aria-pressed', button.dataset.mode === mode);
  }
  const available = new Set(mode === 'hanzi'
    ? ['Space', 'Backspace', 'Enter', ...letters('ABCDEFGHIJKLMNOPQRSTUVWXYZ').map(([code]) => code)]
    : chunks.flatMap(({ steps }) => steps.map(({ code }) => code)));
  if (chunks.some(({ steps }) => steps.some(({ shift }) => shift))) {
    available.add('ShiftLeft');
    available.add('ShiftRight');
  }
  for (const [code, cell] of keyEls) cell.classList.toggle('outside', !available.has(code));
  $('lesson-name').textContent = labels[mode];
  setTip(mode === 'hanzi' ? '跟着拼音打出汉字，再选对候选词。' : mode === 'full'
    ? '按金色提示练习，小键盘也在右边。' : '看准亮起来的键，慢慢来！');
  render();
  (mode === 'hanzi' ? hanziInput : practice).focus({ preventScroll: true });
}

function markWrong(code, message) {
  misses++;
  wrongKey = keyEls.get(code);
  if (wrongKey) {
    wrongKey.classList.add('wrong');
    wrongTimeout = setTimeout(clearWrong, 850);
  }
  setTip(message, true);
  updateStats();
}

function checkHanzi() {
  if (mode !== 'hanzi' || !activeStep()) return;
  const group = chunks[chunkIndex];
  const typed = hanziInput.value;
  if (typed === acceptedHanzi) return;
  clearWrong();
  composedKeys = '';
  if (!group.title.startsWith(typed)) {
    hanziInput.value = acceptedHanzi;
    markWrong(lastInputKey, '字还没选对，看看上面的词，再试一次。');
    highlight(hanziKey(group));
    return;
  }
  correct += typed.length - acceptedHanzi.length;
  stepIndex = typed.length;
  acceptedHanzi = typed;
  if (typed === group.title) {
    chunkIndex++;
    stepIndex = 0;
    hanziInput.value = acceptedHanzi = '';
    setTip(activeStep() ? '这个词打对了，试试下一个！' : '太棒了，你完成了这一轮！');
  } else {
    setTip('继续输入后面的汉字。');
  }
  render();
  if (!activeStep()) $('next').focus({ preventScroll: true });
}

hanziInput.addEventListener('keydown', (event) => {
  if (keyEls.has(event.code) && !modifierCodes.has(event.code)) lastInputKey = event.code;
});
hanziInput.addEventListener('compositionupdate', (event) => {
  if (mode !== 'hanzi' || !activeStep()) return;
  composedKeys = event.data.toLowerCase().replace(/[^a-z]/g, '');
  highlight(hanziKey(chunks[chunkIndex]));
});
hanziInput.addEventListener('compositionend', () => {
  composedKeys = '';
  if (mode === 'hanzi' && activeStep()) highlight(hanziKey(chunks[chunkIndex]));
  setTimeout(checkHanzi, 0);
});
hanziInput.addEventListener('input', (event) => {
  if (!event.isComposing) checkHanzi();
});

window.addEventListener('keydown', (event) => {
  if (mode === 'hanzi') return;
  const target = activeStep();
  if (!target || event.repeat || !keyEls.has(event.code) || systemKeys.has(event.code)) return;
  if (event.metaKey || (!modifierCodes.has(event.code) && (event.altKey || event.ctrlKey))) return;
  if (event.code === 'Tab' && target.code !== 'Tab') return;
  if (document.activeElement.matches('button') && ['Space', 'Enter', 'NumpadEnter'].includes(event.code)) return;
  if (event.code.startsWith('Shift') && !modifierCodes.has(target.code)) return;
  event.preventDefault();
  clearWrong();
  if (event.code === target.code && (target.shift === undefined || target.shift === event.shiftKey)) {
    correct++;
    stepIndex++;
    if (stepIndex === chunks[chunkIndex].steps.length) {
      chunkIndex++;
      stepIndex = 0;
      if (mode === 'letters' && !activeStep()) localStorage.setItem(alphabetCompletedKey, '1');
      setTip(activeStep() ? '这一组完成了！' : '太棒了，你完成了这一轮！');
    } else {
      setTip('按对啦，继续！');
    }
    render();
    if (!activeStep()) $('next').focus({ preventScroll: true });
    return;
  }
  markWrong(event.code, `再试一次，找找 ${formatStep(target)}。`);
});

for (const button of languageButtons) button.addEventListener('click', () => {
  if (button.dataset.language !== language) start(lastModes[button.dataset.language]);
});
for (const button of modeButtons) button.addEventListener('click', () => start(button.dataset.mode));
$('restart').addEventListener('click', () => start(mode));
$('next').addEventListener('click', () => start(mode));
start('letters');
