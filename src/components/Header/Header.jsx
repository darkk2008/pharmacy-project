import logo from '/Logo.png'


function Header() {
  return (
    <header>
    <div className='max-w-5xl p-6 border mx-auto'>
      {/* top */}
      <div className='flex justify-between'>
        <div>
          <h1 className='text-[#7894A4]'>test</h1>
          <select name="region" id="region">
            <option className='text-[#7894A4] font-raleway font-medium' value="moscow">Москва и область</option>
            <option className='text-[#7894A4] font-raleway font-medium' value="peterburg">Санкт-Петербург</option>
            <option className='text-[#7894A4] font-raleway font-medium' value="sibiria">Сибирьская область</option>
            <option className='text-[#7894A4] font-raleway font-medium' value="other">Другое</option>
          </select>
        </div>

      </div>

    </div>
    </header>
  )
}

export default Header