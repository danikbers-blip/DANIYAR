import { useCallback, useEffect, useState } from 'react';

type QuestionReaderProps = {
  text: string;
};

export function QuestionReader({ text }: QuestionReaderProps) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const isSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;

  const speak = useCallback(() => {
    if (!isSupported) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ru-RU';
    utterance.rate = 0.92;
    const russianVoice = window.speechSynthesis.getVoices().find((voice) => voice.lang.startsWith('ru'));
    if (russianVoice) utterance.voice = russianVoice;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  }, [isSupported, text]);

  useEffect(() => {
    speak();
    return () => window.speechSynthesis?.cancel();
  }, [speak]);

  if (!isSupported) return null;

  return <button className="reader-button" type="button" onClick={speak}>{isSpeaking ? '🔊 Читаю…' : '🔈 Прочитать вопрос'}</button>;
}
