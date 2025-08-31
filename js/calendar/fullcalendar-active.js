$(function() {
	var academicCalendar = $('#academic_calendar').data('val')
	if (academicCalendar !== null) {
		var events = []
		for (var ac in academicCalendar){

			if (academicCalendar[ac]['events'] !== undefined) {
				for (var event in academicCalendar[ac]['events']) {
					calevent = academicCalendar[ac]['events'][event]
					events.push({
						title: calevent['title'],
						start: moment(calevent['event_date']),
						color: '#e91e63'
					})
				}
			}
			if (academicCalendar[ac]['weekends'] !== undefined) {
				for (var weekend in academicCalendar[ac]['weekends']) {
					calweekend = academicCalendar[ac]['weekends'][weekend]
					events.push({
						title: 'Weekend',
						start: moment(calweekend),
						color: '#FF0000'
					})
				}
			}
		}


	}


	var todayDate = moment().startOf('day');
    var day = moment("2019-12-25");
	var YM = todayDate.format('YYYY-MM');
	var YESTERDAY = todayDate.clone().subtract(1, 'day').format('YYYY-MM-DD');
	var TODAY = todayDate.format('YYYY-MM-DD');

	var TOMORROW = day.clone().add(1, 'day').format('YYYY-MM-DD');

	$('#calendar').fullCalendar({
		header: {
			left: 'prev,next today',
			center: 'title',
			right: 'month,agendaWeek,agendaDay,listWeek'
		},
		editable: true,
		eventLimit: true, // allow "more" link when too many events
		navLinks: true,
		backgroundColor: '#1f2e86',   
		eventTextColor: '#1f2e86',
		textColor: '#378006',
		dayClick: function(date, jsEvent, view) {

			alert('Clicked on: ' + date.format());

			alert('Coordinates: ' + jsEvent.pageX + ',' + jsEvent.pageY);

			alert('Current view: ' + view.name);

			// change the day's background color just for fun
			$(this).css('background-color', 'red');

		},
		events: events
		/*events: [
			{
				title: 'All Todays Event',
				//start: YM + '-01',
				start: day,
				end: TOMORROW,
				color: '#e91e63'
			},
			{
				title: 'Long Event',
				start: YM + '-07',
				end: YM + '-10',
				color: '#59e0c5'
			},
			{
				id: 999,
				title: 'Repeating Event',
				start: YM + '-09T16:00:00',
				color: '#FF5370'
			},
			{
				id: 999,
				title: 'Repeating Event',
				start: YM + '-16T16:00:00',
				color: '#FF5370'
			},
			{
				title: 'Conference',
				start: YESTERDAY,
				end: TOMORROW,
				color: '#f3c30b'
			},
			{
				title: 'Meeting',
				start: TODAY + 'T10:30:00',
				end: TODAY + 'T12:30:00',
				color: '#1f2e86'
			},
			{
				title: 'Lunch',
				start: TODAY + 'T12:00:00',
				color: '#0D4CFF'
			},
			{
				title: 'Meeting',
				start: TODAY + 'T14:30:00',
				color: '#1f2e86'
			},
			{
				title: 'Happy Hour',
				start: TODAY + 'T17:30:00',
				color: '#AA00FF'
			},
			{
				title: 'Dinner',
				start: TODAY + 'T20:00:00',
				color: '#00BCD4'
			},
			{
				title: 'Birthday Party',
				start: TOMORROW + 'T07:00:00',
				color: '#FF5722'
			},
			{
				title: 'Click for Google',
				url: 'http://google.com/',
				start: YM + '-28',
				color: '#323232'
			}
		]*/
	});
});