document.getElementById('compareForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name1 = document.getElementById('name1').value.trim();
    const price1 = parseFloat(document.getElementById('price1').value);
    const qty1 = parseFloat(document.getElementById('qty1').value);
    const name2 = document.getElementById('name2').value.trim();
    const price2 = parseFloat(document.getElementById('price2').value);
    const qty2 = parseFloat(document.getElementById('qty2').value);

    if (qty1 <= 0 || qty2 <= 0) {
        document.getElementById('result').textContent = 'ปริมาณต้องมากกว่า 0';
        return;
    }

    const unit1 = price1 / qty1;
    const unit2 = price2 / qty2;

    let result = '';
    if (unit1 < unit2) {
        result = `${name1} คุ้มค่ากว่า (${unit1.toFixed(2)} บาท/หน่วย < ${unit2.toFixed(2)} บาท/หน่วย)`;
    } else if (unit2 < unit1) {
        result = `${name2} คุ้มค่ากว่า (${unit2.toFixed(2)} บาท/หน่วย < ${unit1.toFixed(2)} บาท/หน่วย)`;
    } else {
        result = 'ทั้งสองสินค้ามีความคุ้มค่าเท่ากัน';
    }
    document.getElementById('result').textContent = result;
});
