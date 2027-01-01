import Icon from './Icon'
import { RESUME } from '../data/socials'

export default function ResumeAccess({ dialog }) {
  return (
    <dialog ref={dialog} className="resumeDialog" aria-labelledby="resume-title">
      <header>
        <Icon name="lock" size={22}/>
        <h2 id="resume-title">Request résumé access</h2>
        <button className="icon" aria-label="Close" onClick={() => dialog.current.close()}>
          <Icon name="close" size={19}/>
        </button>
      </header>
      <p>My résumé is private. Sign in to Google Drive with the email address you’d like to use and request <strong>Viewer</strong> access.</p>
      <p>Google will email me your request. Once I approve it, open the résumé with that same account.</p>
      <footer>
        <a href={RESUME} target="_blank" rel="noreferrer" onClick={() => dialog.current.close()}>
          Open in Google Drive <Icon name="external" size={17}/>
        </a>
      </footer>
    </dialog>
  )
}
