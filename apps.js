/*
  App list shown on the home page after sign-in.
  To add a new page: create a folder (e.g. notes/index.html), then add one entry below.
  Put <script src="/guard.js"></script> first in the new page's <head> so signed-out visitors are sent to sign in.

  id     short unique name
  name   title on the card
  path   folder link, ending in /
  desc   one short line
  icon   one of: dumbbell, knight, note, chart, calendar, star, grid, music, book, wallet, bowl
  color  card colour (any CSS colour)
  tag    small label, e.g. Fitness, Games
*/
window.APPS = [
  { id: 'logger', name: 'Setlog', path: 'logger/', desc: 'Log workouts, routines, personal records and body stats.', icon: 'dumbbell', color: '#C0322A', tag: 'Fitness' },
  { id: 'chess', name: 'Gambit chess', path: 'chess/', desc: 'Play bots and friends, solve puzzles, review your games.', icon: 'knight', color: '#8A5A36', tag: 'Games' },
  { id: 'meals', name: 'Fuel', path: 'meals/', desc: 'Log meals and track calories, protein, carbs and fat.', icon: 'bowl', color: '#2F8550', tag: 'Nutrition' }
];
