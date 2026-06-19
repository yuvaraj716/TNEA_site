$(document).ready(function() {

    // loginBtn
    $('#loginBtn').click(function() {
        $('#loginModal').fadeIn();
        $('#loginModal').css("background-color", "#908989a6");
    });

    $('#loginClose').click(function() {
        $('#loginModal').fadeOut();
        $('#loginModal').css("background-color", "#fff");
    });

    $('#signupBtn').click(function() {
        $('#signupModal').fadeIn();
    });

    $('#closeSignup').click(function() {
        $('#signupModal').fadeOut();
    });

    // Checkbox select all logic
    $('#select_all').on('click',function(){
        $('.select-item').prop('checked',$(this).prop('checked'))
    });
    $('.select-item').on('change', function() {
        let check = $('.select-item').length === $('.select-item:checked').length;
        $('#select_all').prop('checked', check);
    });

    //  LIVE SEARCH
    /*$('#searchInput').on('input', function() {
        var inputValue = $(this).val().toLowerCase();
        var value = false;

        $('#collegeTable tbody tr').each(function() {
            var row = $(this);
            var rowValue = row.text().toLowerCase();
            var match = rowValue.includes(inputValue);
            var regex = new RegExp(inputValue, 'gi');

            row.find('td').each(function() {
                var td = $(this);
                var originalText = td.text();
                var newhtml = originalText.replace(regex, function(match) {
                    return `<span class="bg-warning fw-normal">${match}</span>`;
                });
                td.html(newhtml);
            });

            row.toggle(match);

            if (match) value = true;
        });

        //  Toggle no-found message
        if (value) {
            $('#no-found').addClass("d-none");
        } else {
            $('#no-found').removeClass("d-none");
        }
    });
    */
});
