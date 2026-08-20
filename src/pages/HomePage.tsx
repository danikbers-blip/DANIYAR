import { Auth } from '../components/Auth';

const games = [
  {
    icon: '⚡',
    theme: 'quiz',
    title: 'Квиз-батл',
    text: 'Крутите колесо, отвечайте на вопросы и собирайте категории знаний.',
  },
  {
    icon: 'A',
    theme: 'alias',
    title: 'Alias',
    text: 'Объясняйте слова своей команде на скорость, не называя их напрямую.',
  },
  {
    icon: '↗',
    theme: 'wall',
    title: 'Прыгун по стенам',
    text: 'Тренируйте реакцию: поднимайтесь выше, собирайте монеты и обходите шипы.',
  },
  {
    icon: '▦',
    theme: 'blast',
    title: 'Блок Бласт',
    text: 'Расставляйте фигуры на поле 8×8, взрывайте линии и собирайте комбо.',
  },
];

export function HomePage() {
  return (
    <main className="home-shell">
      <div className="home-glow" />

      <section className="home-hero">
        <div className="home-logo" aria-hidden="true">◆</div>
        <p className="home-welcome">4 МИНИ-ИГРЫ · ОДНО ПРИКЛЮЧЕНИЕ</p>
        <h1>Шесть граней<br /><span>знаний</span></h1>
        <p className="home-hero__intro">
          Играй один или собирай друзей: проверяй знания, объясняй слова,
          тренируй реакцию и решай головоломки.
        </p>
        <div className="home-steps">
          <div><b>1</b><span><strong>Создай аккаунт</strong><small>Чтобы сохранить свой прогресс</small></span></div>
          <div><b>2</b><span><strong>Выбери игру</strong><small>Квиз, Alias, Прыгун или Блок Бласт</small></span></div>
          <div><b>3</b><span><strong>Играй и побеждай</strong><small>Набирай очки и ставь рекорды</small></span></div>
        </div>
        <a className="home-start-link" href="#signup">Начать играть ↓</a>
      </section>

      <section className="home-signup" id="signup" aria-label="Регистрация">
        <p className="home-welcome">ПЕРВЫЙ ШАГ</p>
        <Auth mode="signup" />
        <a className="home-scroll-link" href="#about-game">Что это за игра? ↓</a>
      </section>

      <section className="home-about" id="about-game">
        <p className="home-about__kicker">ШЕСТЬ ГРАНЕЙ ЗНАНИЙ</p>
        <h2>Играй, соревнуйся и узнавай новое</h2>
        <p className="home-about__intro">
          Это сборник мини-игр для одного игрока и компании друзей. Здесь можно проверить
          знания, скорость реакции и умение объяснять — а прогресс сохранится в аккаунте.
        </p>

        <div className="home-game-grid">
          {games.map((game) => (
            <article className={`home-game-card home-game-card--${game.theme}`} key={game.title}>
              <span>{game.icon}</span>
              <h3>{game.title}</h3>
              <p>{game.text}</p>
            </article>
          ))}
        </div>

        <p className="home-about__hint">
          Создайте аккаунт сверху, выберите игру и начните первую партию.
        </p>
      </section>
    </main>
  );
}
