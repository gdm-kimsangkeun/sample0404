    <script>
        // 빠른상담 예약 AJAX
        function fastAjax(f) {

            let dataFrm = $(f).serialize();

            $.ajax({
                url: '/ajax/fast_ajax.php',
                type: 'post',
                dataType: 'json',
                data: dataFrm,
            })
                .done(function (r) {
                    if (r.result) {
                        alert('상담이 접수되었습니다.');
                        // $('#fwrite')[0].reset();
                        location.reload();
                    } else {
                        alert('오류가 발생했습니다.');
                        location.reload();
                    }
                })
                .fail(function (r) {
                    console.log(r);
                });
            return false;
        }
    </script>

    <script>
        // 숫자입력 함수
        function InputNumber(el, type = '') {
            if (type == 'phone') { el.value = setHyphen(NotNum(el.value)); }
            else if (type == 'comma') { el.value = setComma(NotNum(el.value)); }
            else if (type == '') { el.value = NotNum(el.value); }
        }
        function setHyphen(param) {
            param = String(param);
            return param.replace(/[^0-9]/g, '').replace(/^(\d{0,3})(\d{0,4})(\d{0,4})$/g, "$1-$2-$3").replace(/(\-{1,2})$/g, "");
        }
        function setComma(param) {
            param = String(param);
            return param.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        }
        function NotNum(param) {
            param = String(param);
            return param.replace(/[^\d]+/g, '');
        }
    </script>