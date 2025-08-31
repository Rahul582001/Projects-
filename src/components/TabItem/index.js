import './index.css'

const TabItem = props => {
  const {tabDetails, updateActiveTabId,isActive} = props
  const {tabId, displayText} = tabDetails
  const onClicking = () => {
    updateActiveTabId(tabId)
  }
  const ativeTabItemClassName= isActive ? 'active-tab-btn' : ''
  return (
    <li className="tab-item-container ">
      <button onClick={onClicking} type="button" className={`tab-btn ${ativeTabItemClassName}`}>
        {displayText}
      </button>
    </li>
  )
}

export default TabItem
