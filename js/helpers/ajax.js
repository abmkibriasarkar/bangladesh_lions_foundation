/**
 * get data for select on change of another
 * @param routeUrl
 * @param foreignId
 * @param idToAppend
 * @param displayedField
 * @param valueField
 */
function getDataByForeignId( routeUrl, foreignId, idToAppend, displayedField='name', valueField='id') {

    $.ajax({ 
        type: "get",
        url: routeUrl,
        data: foreignId,
        dataType: 'json',
        success: function (result) {
            console.log(result);
            idToAppend.html('<option value="">Select</option>');
            if (result.data.length > 0) {
                $.each(result.data, function(index, value){
                    var $option = $("<option/>", {
                        value: value[valueField],
                        text: value[displayedField]
                    });
                    idToAppend.append($option);
                })
            }
        }
    });

}

