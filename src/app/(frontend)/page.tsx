'use client';
import Image from 'next/image';
import { useState, type FormEvent } from "react";

const nav = [
	["services", "Услуги"],
	["equipment", "Оборудование"],
	["documents", "Документы"],
	["about", "О компании"],
	["contacts", "Контакты"],
];
const services = [
	[
		"Шум",
		"Измерение уровней шума на рабочих местах.",
		"Уровень звука, эквивалентный уровень звука",
	],
	["Вибрация", "Измерение общей и локальной вибрации.", "Виброускорение"],
	[
		"Микроклимат",
		"Измерение температуры воздуха, относительной влажности и скорости движения воздуха.",
		"Температура, влажность, скорость движения воздуха",
	],
	[
		"Освещённость",
		"Измерение уровня искусственной и естественной освещённости рабочих мест.",
		"Освещённость, коэффициент естественной освещённости",
	],
];
const instruments = [
	{ name: "ЭКОФИЗИКА-110А", type: "Шумомер-виброметр, анализатор спектра", image: "sound", documents: [["sound", "Скачать сертификат"]] },
	{ name: "АК-1000", type: "Акустический калибратор", image: "calibrator", documents: [["calibrator", "Скачать сертификат"]] },
	{ name: "ТКА-ЛЮКС", type: "Люксметр для измерения освещённости", image: "lux", documents: [["lux", "Скачать сертификат"]] },
	{ name: "МЕТЕОСКОП-М", type: "Измеритель параметров микроклимата", image: "climate", documents: [["climate", "Параметры микроклимата"], ["humidity", "Относительная влажность"]] },
];

function Photo({
	alt,
	className = "",
	imageSrc,
}: {
	alt: string;
	className?: string;
	imageSrc?: string;
}) {
	const [failed, fail] = useState(false);
	return (
		<div className={`photo ${className}`}>
			{failed ? (
				<span>Изображение недоступно</span>
			) : (
				<Image
					fill
					sizes="(max-width: 850px) 100vw, 50vw"
					alt={alt}
					onError={() => fail(true)}
					src={imageSrc ?? "/site-workplace.png"}
				/>
			)}
		</div>
	);
}

export default function HomePage() {
 const [status, setStatus] = useState('');
 const [pending, setPending] = useState(false);
 async function submit(e: FormEvent<HTMLFormElement>) {
  e.preventDefault();
  const form = e.currentTarget;
  setPending(true);
  setStatus('');
  try {
   const response = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
   const result = await response.json();
   setStatus(result.message);
   if (response.ok) form.reset();
  } catch {
   setStatus('Не удалось отправить запрос. Напишите на Luxcc2019@mail.ru.');
  } finally { setPending(false); }
 }

	return (
		<>
			<header className='border-b border-line'>
				<div className='wrap header'>
					<a href='#' className='brand'>
						<span className='symbol' aria-hidden='true'>
							<i />
							<i />
							<i />
						</span>
						<span>
							<strong>ПРОФРИСК</strong>
							<small>Лабораторные исследования условий труда</small>
						</span>
					</a>
					<nav aria-label='Основная навигация'>
						{nav.map(([id, name]) => (
							<a key={id} href={`#${id}`}>
								{name}
							</a>
						))}
					</nav>
					<a className='button outline' href='#contacts'>
						Запросить исследования <span aria-hidden='true'>↗</span>
					</a>
				</div>
			</header>
			<main>
				<section className='wrap hero'>
					<div className='hero-copy'>
						<div className='tag eyebrow'>
							ИНСТРУМЕНТАЛЬНЫЕ ИССЛЕДОВАНИЯ · УСЛОВИЯ ТРУДА
						</div>
						<h1>
							Измеряем факторы.
							<br />
							Оцениваем риски.
							<br />
							Документируем результат.
						</h1>
						<p>
							Инструментальные лабораторные исследования производственных
							факторов на рабочих местах с оценкой соответствия
							санитарно-гигиеническим нормативам.
						</p>
						<div className='actions'>
							<a className='button solid' href='#contacts'>
								Обсудить проведение исследований{" "}
								<span aria-hidden='true'>↗</span>
							</a>
							<a className='text-link' href='#services'>
								Направления работ ↓
							</a>
						</div>
					</div>
					<figure>
						<Photo
							className='hero-photo'
							alt='Иллюстрация: специалист с измерительным прибором в производственном цехе'
						/>
						<figcaption>
							<span>РИС. 01 / ПРОИЗВОДСТВЕННАЯ СРЕДА</span>
							<span>КАЗАХСТАН</span>
						</figcaption>
					</figure>
				</section>
				<section id='services' className='wrap section'>
					<div className='tag section-index'>01 / НАПРАВЛЕНИЯ РАБОТ</div>
					<div className='section-head'>
						<h2>
							Факторы
							<br />
							производственной среды
						</h2>
						<p>
							Инструментальные измерения параметров рабочей среды для
							объективной оценки условий труда.
						</p>
					</div>
					<div className='service-grid'>
						{services.map(([name, desc, params], i) => (
							<article key={name}>
								<div className='tag'>0{i + 1} / ФАКТОР</div>
								<h3>{name}</h3>
								<p>{desc}</p>
								<div className='parameters'>
									<span className='tag'>ПАРАМЕТРЫ</span>
									<p>{params}</p>
								</div>
							</article>
						))}
					</div>
				</section>
				<section id='documents' className='neutral'>
					<div className='wrap section split items-center'>
						<figure className='mx-auto w-full max-w-[360px]'>
							<Photo
								className='aspect-[210/297] border border-line bg-white'
								imageSrc='/documents/accreditation.webp'
								alt='Первая страница аттестата аккредитации № KZ.T.02.2453'
							/>
							<figcaption><span>СТРАНИЦА 1 / 4</span><span>АТТЕСТАТ</span></figcaption>
						</figure>
						<div>
							<div className='tag'>02 / ДОКУМЕНТЫ</div>
							<h2>Документы и подтверждение деятельности.</h2>
							<h3>Аттестат аккредитации № KZ.T.02.2453</h3>
							<p>Аттестат выдан испытательной лаборатории ТОО «Lux Cleaner Company». Область аккредитации приведена в приложении к аттестату.</p>
							<div className='actions'>
								<a className='button outline' href='/documents/accreditation.pdf' target='_blank' rel='noopener noreferrer' aria-label='Открыть документ в новой вкладке'>
									Открыть документ <span aria-hidden='true'>↗</span>
								</a>
								<a className='button outline' href='/documents/accreditation.pdf' download='Аттестат аккредитации KZ.T.02.2453.pdf'>
									Скачать PDF <span aria-hidden='true'>↓</span>
								</a>
							</div>
						</div>
					</div>
				</section>
				<section id='equipment' className='wrap section'>
					<div className='tag section-index'>03 / ОБОРУДОВАНИЕ</div>
					<div className='section-head'>
						<h2>Техническая основа измерений.</h2>
						<p>
							Приборы лаборатории и сертификаты поверки. Оригиналы документов доступны для скачивания в PDF.
						</p>
					</div>
					<div className='equipment'>
						{instruments.map(({ name, type, image, documents }, i) => (
							<article key={name}>
								<figure>
								<Photo
									className='instrument'
									imageSrc={`/equipment/${image}.webp`}
									alt={`${type} «${name}»`}
								/>
								<figcaption>
									<span>ПРИБОР / 0{i + 1}</span>
									<span>ЛАБОРАТОРНОЕ ОБОРУДОВАНИЕ</span>
								</figcaption>
								</figure>
								<h3>{name}</h3>
								<p>{type}</p>
								<div className='mt-4 grid justify-items-start gap-2'>
									{documents.map(([file, label]) => (
										<a key={file} className='button outline' href={`/equipment/${file}-verification.pdf`} download aria-label={`Скачать PDF: ${name} — ${label === "Скачать сертификат" ? "сертификат поверки" : label}`}>
											{label} <span aria-hidden='true'>PDF ↓</span>
										</a>
									))}
								</div>
							</article>
						))}
					</div>
				</section>
				<section id='about' className='wrap section split items-center'>
					<div>
						<div className='tag'>04 / О КОМПАНИИ</div>
						<h2>Объективные данные для оценки условий труда.</h2>
						<p>
							Испытательная лаборатория ТОО «Lux Cleaner Company» проводит исследования условий труда на
							предприятиях Казахстана. Мы измеряем фактические уровни
							производственных факторов непосредственно на рабочих местах и
							фиксируем полученные данные в протоколах.
						</p>
					</div>
					<figure>
						<Photo
							className='about-photo'
							alt='Иллюстрация: измерения на рабочем месте в цехе'
							imageSrc='/site-workplace-2.png'
						/>
						<figcaption>
							<span>РИС. 02 / ИЗМЕРЕНИЯ НА РАБОЧЕМ МЕСТЕ</span>
						</figcaption>
					</figure>
				</section>
				<section id='contacts' className='dark'>
					<div className='wrap section split'>
						<div>
							<div className='tag'>05 / КОНТАКТЫ</div>
							<h2>Обсудим задачи вашего предприятия.</h2>
							<dl className='details'>
                                <div><dt>Электронная почта</dt><dd><a className='underline break-all' href='mailto:Luxcc2019@mail.ru'>Luxcc2019@mail.ru</a></dd></div>
                                <div><dt>Местоположение</dt><dd>Алматы, Казахстан</dd></div>
							</dl>
						</div>
						<form onSubmit={submit} aria-busy={pending}>
							<div className='form-grid'>
								<label>
									Организация
									<input
										name='organization' maxLength={160}
										required
										autoComplete='organization'
									/>
								</label>
								<label>
									Контактное лицо
									<input name='name' required maxLength={120} autoComplete='name' />
								</label>
								<label>
									Рабочая почта
									<input name='email' required type='email' autoComplete='email' maxLength={254} />
								</label>
								<label>
									Интересующее исследование
									<select name='study' required defaultValue=''>
										<option value='' disabled>
											Выберите направление
										</option>
										{services.map(([name]) => (
											<option key={name}>{name}</option>
										))}
										<option>Несколько факторов</option>
									</select>
								</label>
							</div>
							<label>
								Комментарий
								<textarea name='comment' rows={3} maxLength={2000} />
							</label>
                            <p>Указанная почта нужна, чтобы лаборатория могла ответить на запрос.</p>
                            <button className='button solid disabled:cursor-wait' disabled={pending}>
                                {pending ? 'Отправляем…' : 'Отправить запрос'} <span aria-hidden='true'>↗</span>
                            </button>
                            <p role='status'>{status}</p>
						</form>
					</div>
				</section>
			</main>
			<footer className='wrap footer'>
				<strong>ПРОФРИСК</strong>
				<nav aria-label='Навигация в подвале'>
					{nav.map(([id, name]) => (
						<a key={id} href={`#${id}`}>
							{name}
						</a>
					))}
				</nav>
				<p>Алматы · <a className='underline' href='mailto:Luxcc2019@mail.ru'>Luxcc2019@mail.ru</a></p>
				<div className='footer-bottom'>
					<span>© {new Date().getFullYear()} ПРОФРИСК</span>
					<span>ТОО «Lux Cleaner Company» · БИН 161040008524</span>
				</div>
			</footer>
		</>
	);
}
