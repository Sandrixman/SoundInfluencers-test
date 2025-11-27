import './GlassEffect.scss';

export const GlassEffect = () => {
  return (
    <div className="glass-container">
      <div className="text-wrapper">
        <h1 className="text">
          TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST
          TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST
        </h1>
        <div className="glass-overlay">
          <img src="/Vector.svg" alt="Logo" className="logo-icon" />
          <img src="/Group.svg" alt="SoundInfluencerso-text" className="logo-text"/>
        </div>
      </div>
    </div>
  );
};
