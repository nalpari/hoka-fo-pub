/** 개인정보 제3자 제공 동의 원문을 표시합니다. (Displays the supplied ThirdPartyConsent document.) */
export function ThirdPartyConsent() {
  return (
    <>
      <p>
        <strong>(필수) 개인정보 제3자 제공 동의</strong>
      </p>
      <p>
        회사는 현재 이용자의 개인정보를 제3자에게 제공하지 않습니다.
        <br />
        추후 제휴 서비스 등 제3자 제공이 필요한 경우, 제공받는 자·제공 목적·제공 항목·보유 및
        이용기간을 사전에 명확히 고지하고 별도의 동의를 받겠습니다.
      </p>
      <div className="legal-table">
        <table>
          <colgroup>
            <col style={{ width: '21.79%' }} />
            <col style={{ width: '13.49%' }} />
            <col style={{ width: '33.59%' }} />
            <col style={{ width: '31.13%' }} />
          </colgroup>
          <thead>
            <tr>
              <th>
                <strong>제공받는 자</strong>
              </th>
              <th>
                <strong>국가</strong>
              </th>
              <th>
                <strong>연락처</strong>
              </th>
              <th>
                <strong>제공 일시 및 방법</strong>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>토스페이먼츠</p>
                <p>(Toss Payments)</p>
              </td>
              <td>대한민국</td>
              <td>support@tosspayments.com</td>
              <td>
                <p>매 거래 발생 시,</p>
                <p>시스템 연동(API)을 통한 전송</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
