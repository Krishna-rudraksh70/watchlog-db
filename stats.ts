const movies = {
  plays:   4540+107,
  watched: 4540+107,
  minutes: 492466+10766,
};

const shows = {
  watched: 998,
};

const episodes = {
  plays:   59756+9,
  watched: 59756+9,
  minutes: 1502975+473,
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