import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      
      <div className="naver-header">
        
        <h1 className="naver-header__contents">
          <div className="naver-header__contents__news">
            <a className="to-home">
              N
            </a>
            뉴스
          </div>
          <div className="naver-header__contents__other">
            <a> / 엔터</a>
          </div>
          <div className="naver-header__contents__other">
            <a> / 스포츠</a>
          </div>
          <div className="naver-header__contents__other">
            <a> / 날씨</a>
          </div>
          <div className="naver-header__contents__other">
            <a> / 프리미엄</a>
          </div>
          <div className="login-bt">
            <button type="button">
              로그인
            </button>
          </div>
          <div className="service-bt">
            <button type="button"></button>
          </div>
          <div className="search-bt">
            <button type="button"></button>
          </div>
        </h1>

        <div className="naver-header__categories">
          <div className="categories-component"><a>언론사별</a></div>
          <div className="categories-component"><a>정치</a></div>
          <div className="categories-component"><a>경제</a></div>
          <div className="categories-component"><a>사회</a></div>
          <div className="categories-component"><a>생활/문화</a></div>
          <div className="categories-component"><a>IT/과학</a></div>
          <div className="categories-component"><a>세계</a></div>
          <div className="categories-component"><a>랭킹</a></div>
          <div className="categories-component"><a>신문보기</a></div>
          <div className="categories-component"><a>오피니언</a></div>
          <div className="categories-component"><a>TV</a></div>
          <div className="categories-component"><a>팩트체크</a></div>
          <div className="categories-component"><a>알고리즘 안내</a></div>
          <div className="categories-component"><a>정정보도 모음</a></div>
        </div>
      
      </div>

      <div className="naver-container">
        
        <div className="container-second__contents">
          <span className="news-date"><span className="news-date__data">8.10(일)</span></span>
          <div className="naver-container__contents__list">
            <span className="naver-container__contents__comp"><a>전체 언론사 /</a></span>
            <span className="naver-container__contents__comp"><a>뉴스스탠드 /</a></span>
            <span className="naver-container__contents__comp"><a>라이브러리</a></span>
          </div>
        </div>
        <hr className="area-divide"></hr>
      
        <div className="container-rank__tit">
          <span className="title-rankNews">언론사별 <span className="title-rankNews__highlight">랭킹뉴스</span></span>
          <div className="wh-news">
            <span className="view-news"><a>많이 본 뉴스</a></span>
            <span className="wh-news-divide">/</span>
            <span className="comment-news"><a> 댓글 많은 뉴스</a></span>
          </div>
          <span className="clt-info">
            <button type="button" className="clt-info__bt">
              <span className="clt-txt">집계안내</span>
              <span className="clt-img"></span>
            </button>
          </span>
        </div>
        
        <div className="rank-wrapper">
          <div className="container-rank__area">
            <div className="rank-area__header">
              <span className="rank-area__header__title">조선비즈</span>
              <span className="rank-area__header__move"><a>go</a></span>
            </div>
            <div className="rank-area__footer">
              <ol className="rank-area__list">
                <li className="rank-area__list__comp">
                  <span className="news-title__data">가나다라마바사아자차카타파하</span>
                  <img className="news-img__data"/>
                  <span className="news-time__data"><br/>@10시간전</span>
                </li>
                <li className="rank-area__list__comp">
                  <span className="news-title__data">가나다라마바사아자차카타파하</span>
                  <img className="news-img__data"/>
                  <span className="news-time__data"><br/>@10시간전</span>
                </li>
                <li className="rank-area__list__comp">
                  <span className="news-title__data">가나다라마바사아자차카타파하</span>
                  <img className="news-img__data"/>
                  <span className="news-time__data"><br/>@10시간전</span>
                </li>
                <li className="rank-area__list__comp">
                  <span className="news-title__data">가나다라마바사아자차카타파하</span>
                  <img className="news-img__data"/>
                  <span className="news-time__data"><br/>@10시간전</span>
                </li>
                <li className="rank-area__list__comp">
                  <span className="news-title__data">가나다라마바사아자차카타파하</span>
                  <img className="news-img__data"/>
                  <span className="news-time__data"><br/>@10시간전</span>
                </li>
              </ol>
            </div>
        </div>
          <div className="container-rank__area">
            <div className="rank-area__header">
              <span className="rank-area__header__title">조선비즈</span>
              <span className="rank-area__header__move"><a>go</a></span>
            </div>
            <div className="rank-area__footer">
              <ol className="rank-area__list">
                <li className="rank-area__list__comp">
                  <span className="news-title__data">가나다라마바사아자차카타파하</span>
                  <img className="news-img__data"/>
                  <span className="news-time__data"><br/>@10시간전</span>
                </li>
                <li className="rank-area__list__comp">
                  <span className="news-title__data">가나다라마바사아자차카타파하</span>
                  <img className="news-img__data"/>
                  <span className="news-time__data"><br/>@10시간전</span>
                </li>
                <li className="rank-area__list__comp">
                  <span className="news-title__data">가나다라마바사아자차카타파하</span>
                  <img className="news-img__data"/>
                  <span className="news-time__data"><br/>@10시간전</span>
                </li>
                <li className="rank-area__list__comp">
                  <span className="news-title__data">가나다라마바사아자차카타파하</span>
                  <img className="news-img__data"/>
                  <span className="news-time__data"><br/>@10시간전</span>
                </li>
                <li className="rank-area__list__comp">
                  <span className="news-title__data">가나다라마바사아자차카타파하</span>
                  <img className="news-img__data"/>
                  <span className="news-time__data"><br/>@10시간전</span>
                </li>
              </ol>
            </div>
        </div>
                  <div className="container-rank__area">
            <div className="rank-area__header">
              <span className="rank-area__header__title">조선비즈</span>
              <span className="rank-area__header__move"><a>go</a></span>
            </div>
            <div className="rank-area__footer">
              <ol className="rank-area__list">
                <li className="rank-area__list__comp">
                  <span className="news-title__data">가나다라마바사아자차카타파하</span>
                  <img className="news-img__data"/>
                  <span className="news-time__data"><br/>@10시간전</span>
                </li>
                <li className="rank-area__list__comp">
                  <span className="news-title__data">가나다라마바사아자차카타파하</span>
                  <img className="news-img__data"/>
                  <span className="news-time__data"><br/>@10시간전</span>
                </li>
                <li className="rank-area__list__comp">
                  <span className="news-title__data">가나다라마바사아자차카타파하</span>
                  <img className="news-img__data"/>
                  <span className="news-time__data"><br/>@10시간전</span>
                </li>
                <li className="rank-area__list__comp">
                  <span className="news-title__data">가나다라마바사아자차카타파하</span>
                  <img className="news-img__data"/>
                  <span className="news-time__data"><br/>@10시간전</span>
                </li>
                <li className="rank-area__list__comp">
                  <span className="news-title__data">가나다라마바사아자차카타파하</span>
                  <img className="news-img__data"/>
                  <span className="news-time__data"><br/>@10시간전</span>
                </li>
              </ol>
            </div>
        </div>
                  <div className="container-rank__area">
            <div className="rank-area__header">
              <span className="rank-area__header__title">조선비즈</span>
              <span className="rank-area__header__move"><a>go</a></span>
            </div>
            <div className="rank-area__footer">
              <ol className="rank-area__list">
                <li className="rank-area__list__comp">
                  <span className="news-title__data">가나다라마바사아자차카타파하</span>
                  <img className="news-img__data"/>
                  <span className="news-time__data"><br/>@10시간전</span>
                </li>
                <li className="rank-area__list__comp">
                  <span className="news-title__data">가나다라마바사아자차카타파하</span>
                  <img className="news-img__data"/>
                  <span className="news-time__data"><br/>@10시간전</span>
                </li>
                <li className="rank-area__list__comp">
                  <span className="news-title__data">가나다라마바사아자차카타파하</span>
                  <img className="news-img__data"/>
                  <span className="news-time__data"><br/>@10시간전</span>
                </li>
                <li className="rank-area__list__comp">
                  <span className="news-title__data">가나다라마바사아자차카타파하</span>
                  <img className="news-img__data"/>
                  <span className="news-time__data"><br/>@10시간전</span>
                </li>
                <li className="rank-area__list__comp">
                  <span className="news-title__data">가나다라마바사아자차카타파하</span>
                  <img className="news-img__data"/>
                  <span className="news-time__data"><br/>@10시간전</span>
                </li>
              </ol>
            </div>
        </div>
                  <div className="container-rank__area">
            <div className="rank-area__header">
              <span className="rank-area__header__title">조선비즈</span>
              <span className="rank-area__header__move"><a>go</a></span>
            </div>
            <div className="rank-area__footer">
              <ol className="rank-area__list">
                <li className="rank-area__list__comp">
                  <span className="news-title__data">가나다라마바사아자차카타파하</span>
                  <img className="news-img__data"/>
                  <span className="news-time__data"><br/>@10시간전</span>
                </li>
                <li className="rank-area__list__comp">
                  <span className="news-title__data">가나다라마바사아자차카타파하</span>
                  <img className="news-img__data"/>
                  <span className="news-time__data"><br/>@10시간전</span>
                </li>
                <li className="rank-area__list__comp">
                  <span className="news-title__data">가나다라마바사아자차카타파하</span>
                  <img className="news-img__data"/>
                  <span className="news-time__data"><br/>@10시간전</span>
                </li>
                <li className="rank-area__list__comp">
                  <span className="news-title__data">가나다라마바사아자차카타파하</span>
                  <img className="news-img__data"/>
                  <span className="news-time__data"><br/>@10시간전</span>
                </li>
                <li className="rank-area__list__comp">
                  <span className="news-title__data">가나다라마바사아자차카타파하</span>
                  <img className="news-img__data"/>
                  <span className="news-time__data"><br/>@10시간전</span>
                </li>
              </ol>
            </div>
        </div>
                  <div className="container-rank__area">
            <div className="rank-area__header">
              <span className="rank-area__header__title">조선비즈</span>
              <span className="rank-area__header__move"><a>go</a></span>
            </div>
            <div className="rank-area__footer">
              <ol className="rank-area__list">
                <li className="rank-area__list__comp">
                  <span className="news-title__data">가나다라마바사아자차카타파하</span>
                  <img className="news-img__data"/>
                  <span className="news-time__data"><br/>@10시간전</span>
                </li>
                <li className="rank-area__list__comp">
                  <span className="news-title__data">가나다라마바사아자차카타파하</span>
                  <img className="news-img__data"/>
                  <span className="news-time__data"><br/>@10시간전</span>
                </li>
                <li className="rank-area__list__comp">
                  <span className="news-title__data">가나다라마바사아자차카타파하</span>
                  <img className="news-img__data"/>
                  <span className="news-time__data"><br/>@10시간전</span>
                </li>
                <li className="rank-area__list__comp">
                  <span className="news-title__data">가나다라마바사아자차카타파하</span>
                  <img className="news-img__data"/>
                  <span className="news-time__data"><br/>@10시간전</span>
                </li>
                <li className="rank-area__list__comp">
                  <span className="news-title__data">가나다라마바사아자차카타파하</span>
                  <img className="news-img__data"/>
                  <span className="news-time__data"><br/>@10시간전</span>
                </li>
              </ol>
            </div>
        </div>
                  <div className="container-rank__area">
            <div className="rank-area__header">
              <span className="rank-area__header__title">조선비즈</span>
              <span className="rank-area__header__move"><a>go</a></span>
            </div>
            <div className="rank-area__footer">
              <ol className="rank-area__list">
                <li className="rank-area__list__comp">
                  <span className="news-title__data">가나다라마바사아자차카타파하</span>
                  <img className="news-img__data"/>
                  <span className="news-time__data"><br/>@10시간전</span>
                </li>
                <li className="rank-area__list__comp">
                  <span className="news-title__data">가나다라마바사아자차카타파하</span>
                  <img className="news-img__data"/>
                  <span className="news-time__data"><br/>@10시간전</span>
                </li>
                <li className="rank-area__list__comp">
                  <span className="news-title__data">가나다라마바사아자차카타파하</span>
                  <img className="news-img__data"/>
                  <span className="news-time__data"><br/>@10시간전</span>
                </li>
                <li className="rank-area__list__comp">
                  <span className="news-title__data">가나다라마바사아자차카타파하</span>
                  <img className="news-img__data"/>
                  <span className="news-time__data"><br/>@10시간전</span>
                </li>
                <li className="rank-area__list__comp">
                  <span className="news-title__data">가나다라마바사아자차카타파하</span>
                  <img className="news-img__data"/>
                  <span className="news-time__data"><br/>@10시간전</span>
                </li>
              </ol>
            </div>
        </div>
                          <div className="container-rank__area">
            <div className="rank-area__header">
              <span className="rank-area__header__title">조선비즈</span>
              <span className="rank-area__header__move"><a>go</a></span>
            </div>
            <div className="rank-area__footer">
              <ol className="rank-area__list">
                <li className="rank-area__list__comp">
                  <span className="news-title__data">가나다라마바사아자차카타파하</span>
                  <img className="news-img__data"/>
                  <span className="news-time__data"><br/>@10시간전</span>
                </li>
                <li className="rank-area__list__comp">
                  <span className="news-title__data">가나다라마바사아자차카타파하</span>
                  <img className="news-img__data"/>
                  <span className="news-time__data"><br/>@10시간전</span>
                </li>
                <li className="rank-area__list__comp">
                  <span className="news-title__data">가나다라마바사아자차카타파하</span>
                  <img className="news-img__data"/>
                  <span className="news-time__data"><br/>@10시간전</span>
                </li>
                <li className="rank-area__list__comp">
                  <span className="news-title__data">가나다라마바사아자차카타파하</span>
                  <img className="news-img__data"/>
                  <span className="news-time__data"><br/>@10시간전</span>
                </li>
                <li className="rank-area__list__comp">
                  <span className="news-title__data">가나다라마바사아자차카타파하</span>
                  <img className="news-img__data"/>
                  <span className="news-time__data"><br/>@10시간전</span>
                </li>
              </ol>
            </div>
        </div>
                          <div className="container-rank__area">
            <div className="rank-area__header">
              <span className="rank-area__header__title">조선비즈</span>
              <span className="rank-area__header__move"><a>go</a></span>
            </div>
            <div className="rank-area__footer">
              <ol className="rank-area__list">
                <li className="rank-area__list__comp">
                  <span className="news-title__data">가나다라마바사아자차카타파하</span>
                  <img className="news-img__data"/>
                  <span className="news-time__data"><br/>@10시간전</span>
                </li>
                <li className="rank-area__list__comp">
                  <span className="news-title__data">가나다라마바사아자차카타파하</span>
                  <img className="news-img__data"/>
                  <span className="news-time__data"><br/>@10시간전</span>
                </li>
                <li className="rank-area__list__comp">
                  <span className="news-title__data">가나다라마바사아자차카타파하</span>
                  <img className="news-img__data"/>
                  <span className="news-time__data"><br/>@10시간전</span>
                </li>
                <li className="rank-area__list__comp">
                  <span className="news-title__data">가나다라마바사아자차카타파하</span>
                  <img className="news-img__data"/>
                  <span className="news-time__data"><br/>@10시간전</span>
                </li>
                <li className="rank-area__list__comp">
                  <span className="news-title__data">가나다라마바사아자차카타파하</span>
                  <img className="news-img__data"/>
                  <span className="news-time__data"><br/>@10시간전</span>
                </li>
              </ol>
            </div>
        </div>
  
      </div>

      
      <div className="naver-footer">
          <div className="naver-footer__contents">
            <div className="naver-footer__contents">
              <a>로그인</a>
            </div>
            <div className="naver-footer__contents">
              <a> / 전체서비스</a>
            </div>
            <div className="naver-footer__contents">
              <a> / 서비스안내</a>
            </div>
            <div className="naver-footer__contents">
              <a> / 오류신고</a>
            </div>
            <div className="naver-footer__contents">
              <a> / 고객센터</a>
            </div>
            <div className="naver-footer__contents__lee">
              <span> / 청소년 보호 책임자: 이정규</span>
            </div>
          </div>
        <p className="copyright-txt">
          각 언론사가 직접 콘텐츠를 편집합니다 <br/>
          이 콘텐츠의 저작권은 저작권자 또는 제공처에 있으며, 이를 무단 이용하는 경우 저작권법 등에 따라 법적 책임을 질 수 있습니다.
        </p>
        <img className="naver-txt"/>
      </div>

  </div>

  </div>
  );
}

export default App;
