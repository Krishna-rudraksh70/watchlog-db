const movies = {
  plays:   4522+107,
  watched: 4522+107,
  minutes: 490718+10766,
};

const shows = {
  watched: 998,
};

const episodes = {
  plays:   59754+9,
  watched: 59754+9,
  minutes: 1502925+473,
};

const totalMinutes = movies.minutes + episodes.minutes;
const totalHours   = Math.round(totalMinutes / 60);
const totalDays    = Math.round((totalHours / 24) * 100) / 100;

const totals = {
  minutes: totalMinutes,
  hours:   totalHours,
  days:    totalDays,
};

const statsData = { movies, shows, episodes, totals };

export default statsData;