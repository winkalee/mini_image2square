const fileInput = document.getElementById('file');
const drop = document.getElementById('drop');
const img = document.getElementById('target');
const ratioSelect = document.getElementById('ratio');
const downloadBtn = document.getElementById('download');
const resetBtn = document.getElementById('reset');

let cropper = null;
let currentFileType = 'image/png';

function loadFile(file) {
  if (!file) return;
  if (!file.type.startsWith('image/')) {
    alert('ÇëÑ¡ÔñÍ¼Æ¬ÎÄ¼þ');
    return;
  }

  currentFileType = file.type || 'image/png';
  const url = URL.createObjectURL(file);
  img.src = url;

  img.onload = () => {
    if (cropper) cropper.destroy();

    cropper = new Cropper(img, {
      viewMode: 1,
      autoCropArea: 1,
      movable: true,
      zoomable: true,
      aspectRatio: eval(ratioSelect.value),
    });

    downloadBtn.disabled = false;
    resetBtn.disabled = false;
  };
}

fileInput.addEventListener('change', e => loadFile(e.target.files[0]));

['dragenter', 'dragover'].forEach(ev => {
  drop.addEventListener(ev, e => {
    e.preventDefault();
    drop.style.borderColor = '#66a';
  });
});

['dragleave', 'drop'].forEach(ev => {
  drop.addEventListener(ev, e => {
    e.preventDefault();
    drop.style.borderColor = '#bbb';
  });
});

drop.addEventListener('drop', e => {
  loadFile(e.dataTransfer.files[0]);
});

ratioSelect.addEventListener('change', () => {
  if (cropper) cropper.setAspectRatio(eval(ratioSelect.value));
});

downloadBtn.addEventListener('click', () => {
  if (!cropper) return;

  const canvas = cropper.getCroppedCanvas({ fillColor: '#fff' });

  canvas.toBlob(blob => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'cropped.' + (currentFileType.includes('png') ? 'png' : 'jpg');
    a.click();
  }, currentFileType);
});

resetBtn.addEventListener('click', () => {
  if (cropper) cropper.destroy();
  cropper = null;
  img.src = '';
  fileInput.value = '';
  downloadBtn.disabled = true;
  resetBtn.disabled = true;
});
