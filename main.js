function transliterateToLatin(text) {
const cyrToLat = {
    'а': 'a', 'б': 'b', 'в': 'v', 'г': 'g', 'д': 'd', 'е': 'e', 'ё': 'yo', 'ж': 'zh',
    'з': 'z', 'и': 'i', 'й': 'y', 'к': 'k', 'л': 'l', 'м': 'm', 'н': 'n', 'о': 'o',
    'п': 'p', 'р': 'r', 'с': 's', 'т': 't', 'у': 'u', 'ф': 'f', 'х': 'kh', 'ц': 'ts',
    'ч': 'ch', 'ш': 'sh', 'щ': 'shch', 'ъ': '\'\'', 'ы': 'y', 'ь': '\'', 'э': 'e', 'ю': 'yu',
    'я': 'ya',
    'А': 'A', 'Б': 'B', 'В': 'V', 'Г': 'G', 'Д': 'D', 'Е': 'E', 'Ё': 'Yo', 'Ж': 'Zh',
    'З': 'Z', 'И': 'I', 'Й': 'Y', 'К': 'K', 'Л': 'L', 'М': 'M', 'Н': 'N', 'О': 'O',
    'П': 'P', 'Р': 'R', 'С': 'S', 'Т': 'T', 'У': 'U', 'Ф': 'F', 'Х': 'Kh', 'Ц': 'Ts',
    'Ч': 'Ch', 'Ш': 'Sh', 'Щ': 'Shch', 'Ъ': '\'\'', 'Ы': 'Y', 'Ь': '\'', 'Э': 'E', 'Ю': 'Yu',
    'Я': 'Ya'
};

return text.split('').map(char => cyrToLat[char] || char).join('');
}

function capitalizeLatin(text) {
// Разделяем название улицы и тип улицы
let parts = text.split(' ');
let streetNameParts = parts.slice(0, -1);
let streetType = parts[parts.length - 1];

// Обрабатываем название улицы (сохраняем дефисы)
let processedName = streetNameParts.map(part => {
    // Разбиваем части с дефисами
    let subParts = part.split('-');
    let processedSubParts = subParts.map(subPart => {
        if (subPart.length === 0) return subPart;
        return subPart.charAt(0).toUpperCase() + subPart.slice(1).toLowerCase();
    });
    return processedSubParts.join('-');
}).join('\u00A0');

// Тип улицы в нижнем регистре
streetType = streetType.toLowerCase();

return processedName + '\u00A0' + streetType;
}


    var fontsArr = [];
    var canvas;
    var scaler = 1;
    var realWidth = 1275 * scaler;
    var realHeight = 1332 * scaler;
    var maxDisplayWidth = 500;
    var currentScale = 1;
    var isCanvasInitialized = false;
    var textObject;
    var textObjectNumber;
    var textObjectType;
    var textObjectLatin;
    var textObjectTypeHidden;
    var textObjectBuilding;
    var hasBuildingText = false;
    var textObjectLeftNumber;
var textObjectRightNumber;

    
    const TEXT_PADDING_PERCENT = 0.055;
    const MIN_FONT_SIZE = 10;
    const INITIAL_FONT_SIZE = 44 * (realWidth / 500);
    const NUMBER_TOP_NORMAL = 3.35;
const NUMBER_TOP_WITH_BUILDING = 3.75; 
const BUILDING_TOP = 2.6;

function updateCanvasScale() {
if (textObjectLeftNumber) {
textObjectLeftNumber.set({
    left: realWidth * 0.34,
    top: realHeight / 1.095
});
adjustSideNumberSize(textObjectLeftNumber);
}

if (textObjectRightNumber) {
textObjectRightNumber.set({
    left: realWidth * 0.66,
    top: realHeight / 1.095
});
adjustSideNumberSize(textObjectRightNumber);
}
if (textObjectNumber) {
    textObjectNumber.set({
        top: realHeight / (hasBuildingText ? NUMBER_TOP_WITH_BUILDING : NUMBER_TOP_NORMAL)
    });
    adjustNumberSize(textObjectNumber);
}

if (textObjectBuilding) {
    textObjectBuilding.set({
        top: realHeight / BUILDING_TOP
    });
    adjustBuildingSize(textObjectBuilding);
}
if (!isCanvasInitialized) return;

var containerWidth = $('#canvas-container').width();
currentScale = containerWidth / realWidth;

$('#canvas-container').css({
    'height': (realHeight * currentScale) + 'px'
});

$('.canvas-container').css({
    'transform': 'scale(' + currentScale + ')',
    'transform-origin': '0 0'
});

canvas.setDimensions({
    width: realWidth,
    height: realHeight
});

// Обновляем размер шрифта для обоих текстовых объектов
if (textObject) {
    textObject.set('fontSize', INITIAL_FONT_SIZE);
    adjustTextSize(textObject);
}
if (textObjectNumber) {
    // Только если номер не был изменён пользователем
    if (!$('#number-edit').is(':focus')) {
        adjustNumberSize(textObjectNumber);
    }
}
if (textObjectType) {
textObjectType.set('fontSize', INITIAL_FONT_SIZE * 0.685);
adjustTypeSize(textObjectType);
}
if (textObjectLatin) {
    textObjectLatin.set('fontSize', INITIAL_FONT_SIZE * 0.425);
    adjustLatinTextSize(textObjectLatin);
}

canvas.renderAll();
}



    function loadAndPositionSVG() {
        fabric.loadSVGFromURL('/address/images/address-sign1.svg', 
            function(objects, options) {
                var svgObject = fabric.util.groupSVGElements(objects, options);
                var scale = realHeight / svgObject.height;
                
                svgObject.set({
                    scaleX: scale,
                    scaleY: scale,
                    left: realWidth / 2,
                    top: realHeight / 2,
                    originX: 'center',
                    originY: 'center',
                    selectable: false,
                    evented: false,
                    lockMovementX: true,
                    lockMovementY: true,
                    lockRotation: true,
                    lockScalingX: true,
                    lockScalingY: true
                });
                
                canvas.insertAt(svgObject, 0);
                canvas.renderAll();
                updateCanvasScale();
            },
            null,
            { crossOrigin: 'anonymous' }
        );
    }

    function adjustTextSize(textObj) {
        const maxWidth = realWidth * (1 - 2 * TEXT_PADDING_PERCENT);
        let fontSize = textObj.fontSize;
        
        textObj.set('fontSize', INITIAL_FONT_SIZE);
        canvas.renderAll();
        
        const textWidth = textObj.calcTextWidth();
        
        if (textWidth > maxWidth) {
            fontSize = INITIAL_FONT_SIZE;
            while (textObj.calcTextWidth() > maxWidth && fontSize > MIN_FONT_SIZE) {
                fontSize -= 0.5;
                textObj.set('fontSize', fontSize);
                canvas.renderAll();
            }
        }
    }
function adjustNumberSize(numberObj) {
const maxWidth = realWidth * 0.4;
const currentText = $('#number-edit').val();
// Базовый размер зависит от наличия текста в строении
const baseSizeMultiplier = hasBuildingText ? 
    (currentText.length > 3 ? 1.8 : 2.45) :  // Уменьшаем на ~30%
    (currentText.length > 3 ? 2.0 : 3.27);    // Оригинальный размер

const baseSize = INITIAL_FONT_SIZE * baseSizeMultiplier;

let fontSize = baseSize;

canvas.renderOnAddRemove = false;
numberObj.set('fontSize', baseSize);
const numberWidth = numberObj.calcTextWidth();

if (numberWidth > maxWidth) {
    fontSize = baseSize;
    while (numberObj.calcTextWidth() > maxWidth && fontSize > MIN_FONT_SIZE) {
        fontSize -= 0.25;
        numberObj.set('fontSize', fontSize);
    }
}

canvas.renderOnAddRemove = true;
canvas.renderAll();
}

function adjustTypeSize(typeObj) {
const maxWidth = realWidth * 0.35;
const baseSize = INITIAL_FONT_SIZE * 0.685;
let fontSize = baseSize;

canvas.renderOnAddRemove = false;
typeObj.set('fontSize', baseSize);

if (typeObj.calcTextWidth() > maxWidth) {
    while (typeObj.calcTextWidth() > maxWidth && fontSize > MIN_FONT_SIZE) {
        fontSize -= 0.5;
        typeObj.set('fontSize', fontSize);
    }
}

canvas.renderOnAddRemove = true;
canvas.renderAll();
}

function adjustLatinTextSize(latinObj) {
const maxWidth = realWidth * 0.89;
const baseSize = INITIAL_FONT_SIZE * 0.425;
let fontSize = baseSize;

canvas.renderOnAddRemove = false;
latinObj.set('fontSize', baseSize);

if (latinObj.calcTextWidth() > maxWidth) {
    while (latinObj.calcTextWidth() > maxWidth && fontSize > MIN_FONT_SIZE) {
        fontSize -= 0.5;
        latinObj.set('fontSize', fontSize);
    }
}

canvas.renderOnAddRemove = true;
canvas.renderAll();
}


function adjustBuildingSize(buildingObj) {
const maxWidth = realWidth * 0.18;
const baseSize = INITIAL_FONT_SIZE * 0.87;
let fontSize = baseSize;

canvas.renderOnAddRemove = false;
buildingObj.set('fontSize', baseSize);

if (buildingObj.calcTextWidth() > maxWidth) {
    while (buildingObj.calcTextWidth() > maxWidth && fontSize > MIN_FONT_SIZE) {
        fontSize -= 0.5;
        buildingObj.set('fontSize', fontSize);
    }
}

canvas.renderOnAddRemove = true;
canvas.renderAll();
}


function adjustSideNumberSize(numberObj) {
const maxWidth = realWidth * 0.2;
const baseSize = INITIAL_FONT_SIZE * 0.5;
let fontSize = baseSize;

canvas.renderOnAddRemove = false;
numberObj.set('fontSize', baseSize);

if (numberObj.calcTextWidth() > maxWidth) {
    while (numberObj.calcTextWidth() > maxWidth && fontSize > MIN_FONT_SIZE) {
        fontSize -= 0.5;
        numberObj.set('fontSize', fontSize);
    }
}

canvas.renderOnAddRemove = true;
canvas.renderAll();
}


function updateText() {
var newText = $('#text-edit').val().replace(/ /g, '\u00A0');

if (textObject && newText !== undefined) {
    textObject.set({
        text: newText.toUpperCase(),
        noWrap: true // Сохраняем запрет переноса
    });
    adjustTextSize(textObject);
    canvas.renderAll();
}
}

   function updateNumber() {
var newNumber = $('#number-edit').val().replace(/ /g, '\u00A0');

if (textObjectNumber && newNumber !== undefined) {
    textObjectNumber.set({
        text: newNumber,
        noWrap: true, // Запрещаем перенос
    });
    adjustNumberSize(textObjectNumber);
    canvas.renderAll();
}
}

function updateType() {
var newType = $('#type-edit').val().replace(/ /g, '\u00A0');

if (textObjectType && newType !== undefined) {
    textObjectType.set({
        text: newType.toUpperCase(),
        noWrap: true
    });
    adjustTypeSize(textObjectType);
    canvas.renderAll();
}
}

function updateLatinText() {
if (!textObjectTypeHidden || !textObjectLatin) return;

const streetName = $('#text-edit').val();
const streetType = textObjectTypeHidden.get('text').replace(/\u200A/g, '');

textObjectLatin.set({
    text: capitalizeLatin(transliterateToLatin(streetName + ' ' + streetType)),
    noWrap: true
});
adjustLatinTextSize(textObjectLatin);
canvas.renderAll();
}


function processTypeInput(input) {
if (!textObjectTypeHidden || !textObjectType) return;

const value = input.value.trim().toUpperCase().replace(/ /g, '\u00A0');
const withKerning = value.split('').join('\u200A\u200A').replace(/ /g, '\u00A0');

textObjectTypeHidden.set('text', withKerning);
textObjectType.set('text', withKerning);

adjustTypeSize(textObjectType);
canvas.renderAll();
updateLatinText();
}

// Функция для обновления текста корпуса
function updateBuilding() {
var newBuilding = $('#building-edit').val().replace(/ /g, '\u00A0').toUpperCase();
hasBuildingText = newBuilding.length > 0;

if (textObjectBuilding && newBuilding !== undefined) {
    textObjectBuilding.set({
        text: newBuilding,
        noWrap: true
    });
    
    // Обновляем позицию основного номера
    textObjectNumber.set({
        top: realHeight / (hasBuildingText ? NUMBER_TOP_WITH_BUILDING : NUMBER_TOP_NORMAL)
    });
    
    adjustBuildingSize(textObjectBuilding);
    adjustNumberSize(textObjectNumber);
    canvas.renderAll();
}
}

function updateLeftNumber() {
var newNumber = $('#left-number-edit').val().replace(/ /g, '\u00A0');
if (textObjectLeftNumber && newNumber !== undefined) {
    textObjectLeftNumber.set({ text: newNumber });
    adjustSideNumberSize(textObjectLeftNumber);
    canvas.renderAll();
}
}

function updateRightNumber() {
var newNumber = $('#right-number-edit').val().replace(/ /g, '\u00A0');
if (textObjectRightNumber && newNumber !== undefined) {
    textObjectRightNumber.set({ text: newNumber });
    adjustSideNumberSize(textObjectRightNumber);
    canvas.renderAll();
}
}


    function downloadSVG() {
const originalOriginX = textObject.originX;
const originalOriginY = textObject.originY;
const originalLeft = textObject.left;
const originalTop = textObject.top;
const originalNumberOriginX = textObjectNumber.originX;
const originalNumberOriginY = textObjectNumber.originY;
const originalNumberLeft = textObjectNumber.left;
const originalNumberTop = textObjectNumber.top;
const originalTypeOriginX = textObjectType.originX;
const originalTypeOriginY = textObjectType.originY;
const originalTypeLeft = textObjectType.left;
const originalTypeTop = textObjectType.top;
const originalLatinOriginX = textObjectLatin.originX;
const originalLatinOriginY = textObjectLatin.originY;
const originalLatinLeft = textObjectLatin.left;
const originalLatinTop = textObjectLatin.top;
const originalBuildingOriginX = textObjectBuilding.originX;
const originalBuildingOriginY = textObjectBuilding.originY;
const originalBuildingLeft = textObjectBuilding.left;
const originalBuildingTop = textObjectBuilding.top;
const originalLeftNumberOriginX = textObjectLeftNumber.originX;
const originalLeftNumberOriginY = textObjectLeftNumber.originY;
const originalLeftNumberLeft = textObjectLeftNumber.left;
const originalLeftNumberTop = textObjectLeftNumber.top;

const originalRightNumberOriginX = textObjectRightNumber.originX;
const originalRightNumberOriginY = textObjectRightNumber.originY;
const originalRightNumberLeft = textObjectRightNumber.left;
const originalRightNumberTop = textObjectRightNumber.top; // Добавлена эта строка


// Получаем текст из поля ввода (без спецсимволов)
const streetName = $('#text-edit').val()
    .replace(/[^a-zA-Zа-яА-Я0-9\s-]/g, '') // Оставляем буквы, цифры, пробелы и дефисы
    .trim();

const houseNumber = $('#number-edit').val()
    .replace(/[^a-zA-Zа-яА-Я0-9\s-]/g, '') // Оставляем буквы, цифры, пробелы и дефисы
    .trim();
const streetType = textObjectTypeHidden 
? textObjectTypeHidden.get('text').replace(/[^a-zA-Zа-яА-Я0-9\s-]/g, '').replace(/\u200A/g, '')
: $('#type-edit').val().replace(/[^a-zA-Zа-яА-Я0-9\s-]/g, '');

const building = $('#building-edit').val()
.replace(/[^a-zA-Zа-яА-Я0-9\s-]/g, '')
.trim();

    


textObject.set({
    originX: 'left',
    originY: 'top',
    left: originalLeft - (textObject.width * (originalOriginX === 'center' ? 0.5 : 0)),
    top: originalTop - (textObject.height * (originalOriginY === 'center' ? 0.5 : 0))
});
textObjectNumber.set({
    originX: 'left',
    originY: 'top',
    left: originalNumberLeft - (textObjectNumber.width * (originalNumberOriginX === 'center' ? 0.5 : 0)),
    top: originalNumberTop - (textObjectNumber.height * (originalNumberOriginY === 'center' ? 0.5 : 0))
});
textObjectType.set({
originX: 'left',
originY: 'top',
left: originalTypeLeft - (textObjectType.width * (originalTypeOriginX === 'center' ? 0.5 : 0)),
top: originalTypeTop - (textObjectType.height * (originalTypeOriginY === 'center' ? 0.5 : 0))
});
textObjectLatin.set({
    originX: 'left',
    originY: 'top',
    left: originalLatinLeft - (textObjectLatin.width * (originalLatinOriginX === 'center' ? 0.5 : 0)),
    top: originalLatinTop - (textObjectLatin.height * (originalLatinOriginY === 'center' ? 0.5 : 0))
});
textObjectBuilding.set({
originX: 'left',
originY: 'top',
left: originalBuildingLeft - (textObjectBuilding.width * (originalBuildingOriginX === 'center' ? 0.5 : 0)),
top: originalBuildingTop - (textObjectBuilding.height * (originalBuildingOriginY === 'center' ? 0.5 : 0))
});
textObjectLeftNumber.set({
originX: 'left',
originY: 'top',
left: originalLeftNumberLeft - (textObjectLeftNumber.width * (originalLeftNumberOriginX === 'center' ? 0.5 : 0)),
top: originalLeftNumberTop - (textObjectLeftNumber.height * (originalLeftNumberOriginY === 'center' ? 0.5 : 0))
});

textObjectRightNumber.set({
originX: 'left',
originY: 'top',
left: originalRightNumberLeft - (textObjectRightNumber.width * (originalRightNumberOriginX === 'center' ? 0.5 : 0)),
top: originalRightNumberTop - (textObjectRightNumber.height * (originalRightNumberOriginY === 'center' ? 0.5 : 0))
});

var svg = canvas.toSVG({
    suppressPreamble: true,
    viewBox: {
        x: 0,
        y: 0,
        width: realWidth,
        height: realHeight
    },
    width: realWidth * scaler,
    height: realHeight * scaler
});

textObject.set({
    originX: originalOriginX,
    originY: originalOriginY,
    left: originalLeft,
    top: originalTop
});
textObjectNumber.set({
    originX: originalNumberOriginX,
    originY: originalNumberOriginY,
    left: originalNumberLeft,
    top: originalNumberTop
});
textObjectType.set({
originX: originalTypeOriginX,
originY: originalTypeOriginY,
left: originalTypeLeft,
top: originalTypeTop
});
textObjectLatin.set({
    originX: originalLatinOriginX,
    originY: originalLatinOriginY,
    left: originalLatinLeft,
    top: originalLatinTop
});
textObjectBuilding.set({
originX: originalBuildingOriginX,
originY: originalBuildingOriginY,
left: originalBuildingLeft,
top: originalBuildingTop
});
textObjectLeftNumber.set({
originX: originalLeftNumberOriginX,
originY: originalLeftNumberOriginY,
left: originalLeftNumberLeft,
top: originalLeftNumberTop
});

textObjectRightNumber.set({
originX: originalRightNumberOriginX,
originY: originalRightNumberOriginY,
left: originalRightNumberLeft,
top: originalRightNumberTop
});

canvas.renderAll();

var blob = new Blob([svg], {type: 'image/svg+xml'});
var url = URL.createObjectURL(blob);

const streetText = $('#text-edit').val();
const formattedName = streetText.toLowerCase()
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

// Формируем имя файла
let sizeName;
if (scaler === 1) sizeName = "45x47 см";
else if (scaler === 1.5555) sizeName = "70x73 см";
else if (scaler === 2) sizeName = "90x94 см";

var a = document.createElement('a');
a.href = url;
a.download = `Адресная табличка ${formattedName} ${houseNumber} ${sizeName}.svg`;
document.body.appendChild(a);
a.click();

setTimeout(function(){
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
}, 100);
}

    $(document).ready(function(){
        canvas = new fabric.Canvas('c', {
            width: realWidth,
            height: realHeight,
            preserveObjectStacking: true,
            selection: false,
            fireRightClick: true,
            stopContextMenu: true,
            allowTouchScrolling: true,
            skipTargetFind: true
        });
document.getElementById('c').addEventListener('touchmove', function(e) {
    if (!canvas.findTarget(e)) {
        e.stopPropagation();
    }
}, { passive: true });
        
        opentype.load('/address/fonts/ALS_Wagon_Bold-Conde.woff', 
function(err, boldFont) {
    if (err) {
        console.error('Error loading bold font:', err);
        return;
    }
    
    // Сохраняем bold шрифт
    fontsArr['als-bold'] = {
        obj: boldFont,
        name: 'als-bold',
    };

    // Загружаем medium шрифт
    opentype.load('/address/fonts/ALS_Wagon_Medium-Con.woff', 
        function(err, mediumFont) {
            if (err) {
                console.error('Error loading medium font:', err);
                return;
            }
            
            // Сохраняем medium шрифт
            fontsArr['als-medium'] = {
                obj: mediumFont,
                name: 'als-medium',
            };
            

            // ▼▼▼ ВСЯ ОСТАЛЬНАЯ ИНИЦИАЛИЗАЦИЯ ДОЛЖНА БЫТЬ ЗДЕСЬ ▼▼▼
            textObject = new fabric.CurvesText('ЧУМБАРОВА-ЛУЧИНСКОГО', {
                fontFamily: 'als-bold',
                width: realWidth * 0.89,
                left: realWidth / 2,
                top: realHeight / 1.21,
                originX: 'center',
                originY: 'center',
                textAlign: 'center',
                fill: '#583315',
                fontSize: INITIAL_FONT_SIZE,
                lineHeight: 1,
                selectable: false,
                evented: false,
                lockMovementX: true,
                lockMovementY: true,
                lockRotation: true,
                lockScalingX: true,
                lockScalingY: true,
noWrap: true, // Запрещаем перенос
            });
            
            canvas.add(textObject);
            $('#text-edit').val(textObject.text);
            
            textObjectNumber = new fabric.CurvesText('84', {
                fontFamily: 'als-bold',
                width: realWidth * 0.49,
                left: realWidth / 2,
                top: realHeight / NUMBER_TOP_NORMAL,
                originX: 'center',
                originY: 'center',
                textAlign: 'center',
                fill: '#583315',
                fontSize: INITIAL_FONT_SIZE * 3.27,
                lineHeight: 1,
                selectable: false,
                evented: false,
                lockMovementX: true,
                lockMovementY: true,
                lockRotation: true,
                lockScalingX: true,
                lockScalingY: true,
noWrap: true, // Запрещаем перенос
            });

            canvas.add(textObjectNumber);
            $('#number-edit').val(textObjectNumber.text);
            
            textObjectType = new fabric.CurvesText('ПРОСПЕКТ', {
                fontFamily: 'als-medium',
                width: realWidth * 0.35,
                left: realWidth / 2,
                top: realHeight / 1.095,
                originX: 'center',
                originY: 'center',
                textAlign: 'center',
                fill: '#583315',
                fontSize: INITIAL_FONT_SIZE * 0.685,
                lineHeight: 1,
                selectable: false,
                evented: false,
                lockMovementX: true,
                lockMovementY: true,
                lockRotation: true,
                lockScalingX: true,
                lockScalingY: true,
noWrap: true // Запрещаем перенос
                
            });
                            canvas.add(textObjectType);

            
            $('#type-edit').val(textObjectType.text);
            
             // Latin надпись
            textObjectLatin = new fabric.CurvesText('', {
                fontFamily: 'als-medium',
                width: realWidth * 0.89,
                left: realWidth / 2,
                top: realHeight / 1.35, // Позиция между типом улицы и названием
                originX: 'center',
                originY: 'center',
                textAlign: 'center',
                fill: '#583315',
                fontSize: INITIAL_FONT_SIZE * 0.425,
                lineHeight: 1,
                selectable: false,
                evented: false,
                lockMovementX: true,
                lockMovementY: true,
                lockRotation: true,
                lockScalingX: true,
                lockScalingY: true,
                noWrap: true
            });

            canvas.add(textObjectLatin);
            
            
            // Номер слева
textObjectLeftNumber = new fabric.CurvesText('82', {
fontFamily: 'als-bold',
width: realWidth * 0.2,
left: realWidth * 0.34,
top: realHeight / 1.095,
originX: 'center',
originY: 'center',
textAlign: 'left',
fill: '#be1622',
fontSize: INITIAL_FONT_SIZE * 0.5,
lineHeight: 1,
selectable: false,
evented: false,
noWrap: true
});
canvas.add(textObjectLeftNumber);
$('#left-number-edit').val(textObjectLeftNumber.text);

// Номер справа
textObjectRightNumber = new fabric.CurvesText('86', {
fontFamily: 'als-bold',
width: realWidth * 0.2,
left: realWidth * 0.66,
top: realHeight / 1.095,
originX: 'center',
originY: 'center',
textAlign: 'right',
fill: '#be1622',
fontSize: INITIAL_FONT_SIZE * 0.5,
lineHeight: 1,
selectable: false,
evented: false,
noWrap: true
});
canvas.add(textObjectRightNumber);
$('#right-number-edit').val(textObjectRightNumber.text);
            
            
textObjectBuilding = new fabric.CurvesText('', {
fontFamily: 'als-bold',
width: realWidth * 0.18,
left: realWidth / 2,
top: realHeight / BUILDING_TOP,
originX: 'center',
originY: 'center',
textAlign: 'center',
fill: '#583315',
fontSize: INITIAL_FONT_SIZE * 0.87,
lineHeight: 1,
selectable: false,
evented: false,
lockMovementX: true,
lockMovementY: true,
lockRotation: true,
lockScalingX: true,
lockScalingY: true,
noWrap: true
});
canvas.add(textObjectBuilding);
            
            
           // В инициализации после создания других текстовых объектов:
const initialTypeText = 'ПРОСПЕКТ';
textObjectTypeHidden = new fabric.Text(initialTypeText.split('').join('\u200A\u200A'), {
fontFamily: 'als-medium',
left: -1000,
top: -1000,
originX: 'center',
originY: 'center',
textAlign: 'center',
fill: '#583315',
fontSize: INITIAL_FONT_SIZE * 0.685,
selectable: false,
evented: false,
visible: false
});

// Сразу обновите видимый объект
if (textObjectType) {
textObjectType.set('text', initialTypeText.split('').join('\u200A\u200A'));
adjustTypeSize(textObjectType);
}
setTimeout(() => {
if (textObjectType && textObjectTypeHidden) {
    const formattedText = textObjectTypeHidden.get('text');
    textObjectType.set('text', formattedText);
    adjustTypeSize(textObjectType);
    canvas.renderAll();
}
}, 100);

// Затем уже вызываем остальные функции
updateLatinText();
            
            
            isCanvasInitialized = true;
            loadAndPositionSVG();
            


            
            $(window).resize(updateCanvasScale);
            $('#text-edit').on('input', updateText);
            $('#number-edit').on('input', function() {
updateNumber();
if (hasBuildingText) {
    adjustNumberSize(textObjectNumber);
}
});
            $('#type-edit').on('input', updateType);
            $('#download-btn').click(downloadSVG);
            $('#type-edit').val(initialTypeText);
            
            
            $('.scaler-btn').click(function() {
                scaler = parseFloat($(this).data('scaler'));
                $('.scaler-btn').removeClass('active');
                $(this).addClass('active');
                console.log('Scaler changed to:', scaler);
            });
            $('#text-edit').on('input', function() {
                updateText();
                updateLatinText();
            });
            $('#building-edit').on('input', updateBuilding);
            
$('#type-edit').on('input', function() {
processTypeInput(this); // Теперь эта функция сама вызывает updateLatinText()
});
$('#left-number-edit').on('input', updateLeftNumber);
$('#right-number-edit').on('input', updateRightNumber);
            // Добавляем и сразу удаляем символ в поле типа
            // ▲▲▲ КОНЕЦ ИНИЦИАЛИЗАЦИИ ▲▲▲
        } // Закрываем callback для medium шрифта
    ); // Закрываем opentype.load для medium шрифта
} // Закрываем callback для bold шрифта
); // Закрываем opentype.load для bold шрифта
});

// Показываем прелоадер сразу
document.body.classList.remove('loaded');

var loadTimeout = setTimeout(function() {
var preloaderText = document.querySelector('.preloader__text');
if (preloaderText) {
    preloaderText.textContent = 'Загрузка занимает больше времени, чем обычно...';
}
}, 3000);

// Один обработчик события load
window.addEventListener('load', function() {
clearTimeout(loadTimeout);

// Даем небольшую задержку для плавности
setTimeout(function() {
    document.body.classList.add('loaded');
    
    // Удаляем прелоадер из DOM после анимации
    setTimeout(function() {
        var preloader = document.querySelector('.preloader');
        if (preloader) {
            preloader.remove();
        }
    }, 150);
}, 250);
});

// На случай ошибки загрузки тоже убираем прелоадер
window.addEventListener('error', function() {
clearTimeout(loadTimeout);
document.body.classList.add('loaded');
setTimeout(function() {
    var preloader = document.querySelector('.preloader');
    if (preloader) {
        preloader.remove();
    }
}, 100);
}, true);

$(document).ready(function(){
// Получаем модальное окно
var modal = document.getElementById("imageModal");
var modalImg = document.getElementById("modalImage");
var captionText = document.getElementById("caption");


$('.placement-image, .clickable-image').on('click', function() {
modal.style.display = "block";
modalImg.src = this.src;
captionText.innerHTML = this.alt;

// Добавляем специальный класс для size-guide-image
if ($(this).hasClass('size-guide-image')) {
    modalImg.classList.add('size-guide');
} else {
    modalImg.classList.remove('size-guide');
}
});
// Получаем все изображения с классом placement-image
var images = document.querySelectorAll(".placement-image");
images.forEach(function(img) {
img.onclick = function() {
modal.style.display = "block";
modalImg.src = this.src;
captionText.innerHTML = this.alt;
}
});

// Получаем элемент <span>, который закрывает модальное окно
var span = document.getElementsByClassName("close")[0];

// Когда пользователь нажимает на <span> (x), закрываем модальное окно
span.onclick = function() { 
modal.style.display = "none";
}

// Закрываем модальное окно при клике вне изображения
modal.onclick = function(event) {
if (event.target == modal) {
modal.style.display = "none";
}
}

// Закрываем модальное окно при нажатии Esc
document.onkeydown = function(event) {
if (event.key === "Escape") {
modal.style.display = "none";
}
}
});