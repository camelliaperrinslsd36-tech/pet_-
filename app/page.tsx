const services = [
  {
    icon: "浴",
    title: "基础洗护",
    description: "温和清洁、耳眼护理、指甲修剪、足底毛清理、吹干梳顺。",
    price: "¥88",
  },
  {
    icon: "剪",
    title: "造型美容",
    description: "泰迪造型、比熊圆头、猫咪局部修剪等，先沟通再下剪。",
    price: "¥168",
  },
  {
    icon: "护",
    title: "皮毛护理",
    description: "针对换毛、打结、干燥和敏感皮肤，搭配护理浴液与深层梳理。",
    price: "¥128",
  },
];

const steps = [
  ["健康初查", "确认皮肤、耳道、打结和情绪状态。"],
  ["定制清洁", "按毛发和皮肤情况选择洗护方案。"],
  ["温柔吹护", "低噪吹干、耐心梳理，减少紧张。"],
  ["交付反馈", "同步照片、护理建议和下次洗护周期。"],
];

const reviews = [
  ["“我家狗很怕吹风，店员一直蹲着安抚，洗完没有炸毛，回来还香了好几天。”", "团团家长"],
  ["“猫咪第一次洗澡，本来很担心。店里会发过程照片，透明度很好。”", "米粒家长"],
  ["“价格提前说清楚，打结处理也会先确认。剪出来的圆头很自然。”", "豆包家长"],
];

export default function Home() {
  return (
    <div className="page">
      <nav className="nav">
        <a className="brand" href="#top" aria-label="泡泡爪宠物洗护店首页">
          <span className="brand-mark">爪</span>
          <span>泡泡爪宠物洗护</span>
        </a>
        <div className="nav-links" aria-label="主导航">
          <a href="#services">服务</a>
          <a href="#process">流程</a>
          <a href="#booking">预约</a>
          <a href="#reviews">口碑</a>
        </div>
        <a className="nav-cta" href="#booking">
          立即预约
        </a>
      </nav>

      <main id="top">
        <section className="hero">
          <div>
            <div className="eyebrow">一宠一巾一消毒 · 透明可视洗护间</div>
            <h1>把毛孩子洗得干净，也哄得安心。</h1>
            <p className="hero-copy">
              泡泡爪提供犬猫洗澡、美容修剪、皮毛护理和接送预约服务。我们用低刺激洗护品、独立烘干箱和耐心安抚，让每一次洗护都更轻松。
            </p>
            <div className="hero-actions">
              <a className="primary-btn" href="#booking">
                预约到店
              </a>
              <a className="ghost-btn" href="tel:13800001234">
                电话咨询
              </a>
            </div>
            <div className="stats" aria-label="门店数据">
              <div className="stat">
                <strong>4.9</strong>
                <span>顾客评分</span>
              </div>
              <div className="stat">
                <strong>35min</strong>
                <span>小型犬基础洗护</span>
              </div>
              <div className="stat">
                <strong>1200+</strong>
                <span>年度服务宠物</span>
              </div>
            </div>
          </div>

          <div className="pet-scene" role="img" aria-label="洗护后披着毛巾的狗狗">
            <div className="scene-badge">
              <div className="bubble-icon">泡</div>
              <div>
                <strong>今日可约 10:30 / 14:00 / 17:30</strong>
                <div>新客基础洗护享 8 折，含耳道清洁与指甲修剪。</div>
              </div>
            </div>
          </div>
        </section>

        <section className="section alt" id="services">
          <div className="wrap">
            <div className="section-head">
              <h2>常用洗护服务</h2>
              <p>按体型、毛量和皮肤状态报价，到店评估后确认；不强制办卡，不隐形加项。</p>
            </div>
            <div className="service-grid">
              {services.map((service) => (
                <article className="card" key={service.title}>
                  <div className="card-icon">{service.icon}</div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <div className="price">
                    {service.price} <span>起</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="process">
          <div className="wrap">
            <div className="section-head">
              <h2>放心交给我们的四步</h2>
              <p>每只宠物都有独立记录，洗前确认状态，洗后反馈照片和注意事项。</p>
            </div>
            <div className="process">
              {steps.map(([title, description]) => (
                <div className="step" key={title}>
                  <strong>{title}</strong>
                  <span>{description}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section alt" id="booking">
          <div className="wrap booking">
            <div className="contact-panel">
              <div className="eyebrow">营业时间 10:00-20:00</div>
              <h2>预约前告诉我们宠物的小习惯。</h2>
              <p>怕水、怕吹风、容易应激、皮肤敏感都可以提前备注。我们会预留更宽松的服务时间。</p>
              <div className="contact-list">
                <div className="contact-item">
                  <span>电</span>
                  <div>
                    <strong>138-0000-1234</strong>
                    <br />
                    支持电话、微信同号预约
                  </div>
                </div>
                <div className="contact-item">
                  <span>址</span>
                  <div>
                    <strong>幸福路 88 号沿街商铺</strong>
                    <br />
                    门口可临停 15 分钟
                  </div>
                </div>
                <div className="contact-item">
                  <span>接</span>
                  <div>
                    <strong>3 公里内可接送</strong>
                    <br />
                    需提前 2 小时预约
                  </div>
                </div>
              </div>
            </div>

            <form className="booking-form">
              <div className="field">
                <label htmlFor="owner">联系人</label>
                <input id="owner" name="owner" placeholder="例如：李女士" />
              </div>
              <div className="field">
                <label htmlFor="phone">手机号</label>
                <input id="phone" name="phone" type="tel" placeholder="请输入联系方式" />
              </div>
              <div className="field">
                <label htmlFor="pet">宠物类型</label>
                <select id="pet" name="pet" defaultValue="小型犬">
                  <option>小型犬</option>
                  <option>中大型犬</option>
                  <option>猫咪</option>
                  <option>其他宠物</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="service">预约服务</label>
                <select id="service" name="service" defaultValue="基础洗护">
                  <option>基础洗护</option>
                  <option>造型美容</option>
                  <option>皮毛护理</option>
                  <option>接送洗护</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="date">到店日期</label>
                <input id="date" name="date" type="date" />
              </div>
              <div className="field">
                <label htmlFor="arrivalTime">期望到店时间</label>
                <input
                  id="arrivalTime"
                  name="arrivalTime"
                  type="time"
                  min="10:00"
                  max="20:00"
                  step="1800"
                />
                <span className="field-hint">可填写具体到店时间，我们会优先按此安排。</span>
              </div>
              <div className="field">
                <label htmlFor="time">偏好时间</label>
                <select id="time" name="time" defaultValue="10:00 - 12:00">
                  <option>10:00 - 12:00</option>
                  <option>13:00 - 15:00</option>
                  <option>15:00 - 17:00</option>
                  <option>17:00 - 20:00</option>
                </select>
              </div>
              <div className="field full">
                <label htmlFor="note">特别备注</label>
                <textarea id="note" name="note" placeholder="例如：怕吹风、毛发打结、皮肤敏感、需要接送" />
              </div>
              <button className="primary-btn field full" type="button">
                提交预约信息
              </button>
            </form>
          </div>
        </section>

        <section className="section" id="reviews">
          <div className="wrap">
            <div className="section-head">
              <h2>附近铲屎官的反馈</h2>
              <p>干净只是基础，能让宠物放松下来，才是我们最在意的地方。</p>
            </div>
            <div className="reviews">
              {reviews.map(([quote, author]) => (
                <article className="review" key={author}>
                  <p>{quote}</p>
                  <strong>{author}</strong>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <span>© 2026 泡泡爪宠物洗护店</span>
          <span>犬猫洗护 · 美容造型 · 皮毛护理 · 预约接送</span>
        </div>
      </footer>
    </div>
  );
}
