import React, { useState } from 'react';

/**
 * プレイヤー名入力コンポーネント
 * ゲーム開始前にプレイヤー名を設定する画面
 */
export default function PlayerNameInput({ onNameSet, onSkip }) {
  const [playerName, setPlayerName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // 名前の検証
    if (!playerName.trim()) {
      setError('名前を入力してください');
      return;
    }

    if (playerName.length > 20) {
      setError('名前は20文字以内で入力してください');
      return;
    }

    // 不適切な文字列のチェック
    const forbiddenWords = ['admin', 'system', 'null', 'undefined'];
    if (forbiddenWords.some(word => playerName.toLowerCase().includes(word))) {
      setError('この名前は使用できません');
      return;
    }

    // 特殊文字のチェック（基本的な文字のみ許可）
    const validNamePattern = /^[a-zA-Z0-9あ-んア-ヶー々〇〻\u3400-\u9FFF\s]+$/;
    if (!validNamePattern.test(playerName)) {
      setError('使用できない文字が含まれています');
      return;
    }

    onNameSet(playerName.trim());
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'Arial, sans-serif',
      color: 'white'
    }}>
      <div style={{
        textAlign: 'center',
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(10px)',
        borderRadius: 20,
        padding: '3rem',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        maxWidth: '500px',
        width: '90%'
      }}>
        {/* タイトル */}
        <h1 style={{
          fontSize: '2.5rem',
          margin: '0 0 1rem 0',
          background: 'linear-gradient(45deg, #ffd700, #ffed4e)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)',
          fontWeight: 'bold'
        }}>
          キャラクター作成
        </h1>

        <p style={{
          fontSize: '1.1rem',
          margin: '0 0 2rem 0',
          color: '#e2e8f0',
          lineHeight: 1.6
        }}>
          あなたの高専生としての名前を入力してください
        </p>

        {/* 名前入力フォーム */}
        <form onSubmit={handleSubmit} style={{ marginBottom: '2rem' }}>
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{
              display: 'block',
              marginBottom: '0.5rem',
              fontSize: '1.1rem',
              color: '#ffd700',
              fontWeight: 'bold'
            }}>
              プレイヤー名
            </label>
            <input
              type="text"
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              placeholder="例：田中太郎"
              maxLength={20}
              style={{
                width: '100%',
                padding: '1rem',
                fontSize: '1.1rem',
                borderRadius: 12,
                border: error ? '2px solid #ff6b6b' : '2px solid rgba(255, 255, 255, 0.3)',
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(5px)',
                color: 'white',
                outline: 'none',
                transition: 'border-color 0.3s ease',
                boxSizing: 'border-box'
              }}
              onFocus={(e) => {
                if (!error) {
                  e.target.style.borderColor = '#4299e1';
                }
              }}
              onBlur={(e) => {
                if (!error) {
                  e.target.style.borderColor = 'rgba(255, 255, 255, 0.3)';
                }
              }}
            />
            <div style={{
              textAlign: 'right',
              fontSize: '0.8rem',
              color: '#cbd5e0',
              marginTop: '0.25rem'
            }}>
              {playerName.length}/20文字
            </div>
          </div>

          {/* エラーメッセージ */}
          {error && (
            <div style={{
              background: 'rgba(255, 107, 107, 0.2)',
              color: '#ff6b6b',
              padding: '0.75rem',
              borderRadius: 8,
              marginBottom: '1.5rem',
              fontSize: '0.9rem',
              border: '1px solid rgba(255, 107, 107, 0.3)'
            }}>
              {error}
            </div>
          )}

          {/* ボタン群 */}
          <div style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <button
              type="submit"
              style={{
                background: 'linear-gradient(45deg, #4299e1, #3182ce)',
                color: 'white',
                border: 'none',
                borderRadius: 12,
                padding: '1rem 2rem',
                fontSize: '1.1rem',
                fontWeight: 'bold',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 15px rgba(66, 153, 225, 0.4)',
                transform: 'scale(1)',
                minWidth: '120px'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'scale(1.05)';
                e.target.style.boxShadow = '0 6px 20px rgba(66, 153, 225, 0.6)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'scale(1)';
                e.target.style.boxShadow = '0 4px 15px rgba(66, 153, 225, 0.4)';
              }}
            >
              決定
            </button>

            <button
              type="button"
              onClick={onSkip}
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                color: '#cbd5e0',
                border: '2px solid rgba(255, 255, 255, 0.3)',
                borderRadius: 12,
                padding: '1rem 2rem',
                fontSize: '1rem',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                minWidth: '120px'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = 'rgba(255, 255, 255, 0.2)';
                e.target.style.borderColor = 'rgba(255, 255, 255, 0.5)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                e.target.style.borderColor = 'rgba(255, 255, 255, 0.3)';
              }}
            >
              スキップ
            </button>
          </div>
        </form>

        {/* 注意事項 */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.05)',
          borderRadius: 8,
          padding: '1rem',
          fontSize: '0.85rem',
          color: '#cbd5e0',
          textAlign: 'left'
        }}>
          <div style={{ marginBottom: '0.5rem', fontWeight: 'bold' }}>
            📝 名前設定について：
          </div>
          <div>• 1〜20文字以内で入力してください</div>
          <div>• ひらがな、カタカナ、漢字、英数字が使用可能です</div>
          <div>• 後から変更することはできません</div>
          <div>• スキップした場合は「プレイヤー」という名前になります</div>
        </div>
      </div>
    </div>
  );
}
