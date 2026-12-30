// 웹 링크판의 저장 담당(service worker). 앱에는 들어가지 않는다.
// - 첫 화면(index.html)은 인터넷이 되면 늘 새것을 받는다. 그래서 새로 올리면 다음에 열 때 바뀐다. 안 되면 받아 둔 것을 쓴다.
// - assets/ 파일은 이름에 내용 지문이 들어 있어 바뀌지 않는다. 한 번 받으면 받아 둔 것을 쓴다.
const SHELL = ["assets/index-D8DoPrk6.js","assets/apple-B-g2k1bH.webp","assets/bear-happy-91ZaOu_c.webp","assets/bear-home-ngv5muHB.webp","assets/bear-idle-CdPCjM4n.webp","assets/bear-rest-GwC4W7d7.webp","assets/bear-think-DFBHDza-.webp","assets/bread-ERC25iEf.webp","assets/cat-happy-BToqXWlN.webp","assets/cat-home-CaFB6C8G.webp","assets/cat-idle-CYJ8Mlav.webp","assets/cat-think-B-Xr1lA3.webp","assets/chick-happy-R6NQX5tN.webp","assets/chick-home-lq9uYfI7.webp","assets/chick-idle-CupvDLTi.webp","assets/chick-think-AmQOClKZ.webp","assets/cloud-DCAyd_4r.webp","assets/dog-happy-pm_ROasQ.webp","assets/dog-home-BmjGPLCZ.webp","assets/dog-idle-Dx3B5ZQk.webp","assets/dog-think-BtvEpETB.webp","assets/friend-BJG7ONpB.webp","assets/gaegu-korean-700-normal-C1xkLeE_.woff2","assets/gaegu-latin-700-normal-Cqd7nq5i.woff2","assets/gift-C7wQWg-6.webp","assets/ground-HNTo0Y1P.webp","assets/index-CQtQuH2X.css","assets/jua-korean-400-normal-WRlc2lCz.woff2","assets/jua-latin-400-normal-B0wF3VKp.woff2","assets/pencil-HFIgFdS9.webp","assets/pencil-cheer-C00aQsMY.webp","assets/penguin-happy-BZ74aD0l.webp","assets/penguin-home-XIj_KRVu.webp","assets/penguin-idle-Cw-ctP-O.webp","assets/penguin-think-TYI0ERjv.webp","assets/person-DMJ9_ye7.webp","assets/rabbit-happy-BOs2ouqb.webp","assets/rabbit-home-B-SeeDj-.webp","assets/rabbit-idle-CYi70EtP.webp","assets/rabbit-think-C0EI9YpU.webp","assets/star-VAxHGzgt.webp"]
const FILES = ["assets/index-D8DoPrk6.js","assets/apple-B-g2k1bH.webp","assets/bakery-01-BQbkJk5y.webp","assets/bakery-02-_f5fvvsW.webp","assets/bakery-03-DfkoAYCM.webp","assets/bakery-04-B-OKDK9h.webp","assets/bakery-05-BE3FMPoM.webp","assets/bakery-06-EcK2RA65.webp","assets/bakery-07-LwpoMItY.webp","assets/bakery-08-C9GE_SsM.webp","assets/bakery-09-cjanCiIq.webp","assets/bakery-10-CcYaJxom.webp","assets/bear-happy-91ZaOu_c.webp","assets/bear-home-ngv5muHB.webp","assets/bear-idle-CdPCjM4n.webp","assets/bear-rest-GwC4W7d7.webp","assets/bear-think-DFBHDza-.webp","assets/bread-ERC25iEf.webp","assets/cat-happy-BToqXWlN.webp","assets/cat-home-CaFB6C8G.webp","assets/cat-idle-CYJ8Mlav.webp","assets/cat-think-B-Xr1lA3.webp","assets/catmap-01-BafgwhKM.webp","assets/catmap-02-CIs3Ex1K.webp","assets/catmap-03-jBNtSYRi.webp","assets/catmap-04-BP0A4yP2.webp","assets/catmap-05-adrnlFY0.webp","assets/catmap-06-3cvp0swU.webp","assets/catmap-07-CR5yLC3X.webp","assets/catmap-08-Df2DSMyn.webp","assets/catmap-09-B2mRBbwo.webp","assets/catmap-10-BJxkaDVl.webp","assets/chick-happy-R6NQX5tN.webp","assets/chick-home-lq9uYfI7.webp","assets/chick-idle-CupvDLTi.webp","assets/chick-think-AmQOClKZ.webp","assets/cloud-01-PUPhzQQe.webp","assets/cloud-02-CfU0Rb9c.webp","assets/cloud-03-DWRPNar8.webp","assets/cloud-04-MGhhuXU7.webp","assets/cloud-05-CWjYUxW9.webp","assets/cloud-06-M3q1rkl7.webp","assets/cloud-07--w775Fy_.webp","assets/cloud-08-BK0rBFwZ.webp","assets/cloud-09-DtkLH7C6.webp","assets/cloud-10-CMuSW47c.webp","assets/cloud-DCAyd_4r.webp","assets/clover-01-CSUQ1RvC.webp","assets/clover-02-BldbiR4F.webp","assets/clover-03-B9qg-ghR.webp","assets/clover-04-B2rhCA7y.webp","assets/clover-05-C56lZFhU.webp","assets/clover-06-DfyUKie_.webp","assets/clover-07-CsXkQAIJ.webp","assets/clover-08-7QDM7Ngq.webp","assets/clover-09-Bu7RwvAF.webp","assets/clover-10-BauI3dtR.webp","assets/coral-01-3JROJvWg.webp","assets/coral-02-g479bW-L.webp","assets/coral-03-ClLLdOur.webp","assets/coral-04-siJ0F2ln.webp","assets/coral-05-CITJD7xU.webp","assets/coral-06-BlpBiq-k.webp","assets/coral-07-B6WRriY-.webp","assets/coral-08-BrkbCq05.webp","assets/coral-09-BWbtJuF-.webp","assets/coral-10-Bub3XQcq.webp","assets/dog-happy-pm_ROasQ.webp","assets/dog-home-BmjGPLCZ.webp","assets/dog-idle-Dx3B5ZQk.webp","assets/dog-think-BtvEpETB.webp","assets/friend-BJG7ONpB.webp","assets/gaegu-korean-700-normal-C1xkLeE_.woff2","assets/gaegu-latin-700-normal-Cqd7nq5i.woff2","assets/gift-C7wQWg-6.webp","assets/ground-HNTo0Y1P.webp","assets/index-CQtQuH2X.css","assets/jua-korean-400-normal-WRlc2lCz.woff2","assets/jua-latin-400-normal-B0wF3VKp.woff2","assets/melody-01-C2GEwjso.webp","assets/melody-02-BFOpsKDS.webp","assets/melody-03-Xl7Ohani.webp","assets/melody-04-aiPPM5Ns.webp","assets/melody-05-Dm5V8woy.webp","assets/melody-06-5sI9PbLQ.webp","assets/melody-07-CIfDOVgD.webp","assets/olympus-01-B2Oux_H6.webp","assets/olympus-02-CZTfr6b9.webp","assets/olympus-03-ByFYMP63.webp","assets/olympus-04-D-Jo81dE.webp","assets/olympus-05-DzQ-YdkY.webp","assets/olympus-06-L0GzvH8g.webp","assets/olympus-07-DegjmuQ7.webp","assets/olympus-08-C7aXYs_6.webp","assets/olympus-09-ufZiR__a.webp","assets/olympus-10-D3QTjuQd.webp","assets/pencil-01-ko7VRdMi.webp","assets/pencil-02-Dvuf5hBf.webp","assets/pencil-03-LquKBoIM.webp","assets/pencil-04-DwfovwdO.webp","assets/pencil-05-BD1znFYR.webp","assets/pencil-06-BgIe8Ay9.webp","assets/pencil-07-CuSCWNVZ.webp","assets/pencil-08-VpjySXhz.webp","assets/pencil-09-BnImE93P.webp","assets/pencil-10-DGq-rPZQ.webp","assets/pencil-HFIgFdS9.webp","assets/pencil-cheer-C00aQsMY.webp","assets/penguin-happy-BZ74aD0l.webp","assets/penguin-home-XIj_KRVu.webp","assets/penguin-idle-Cw-ctP-O.webp","assets/penguin-think-TYI0ERjv.webp","assets/person-DMJ9_ye7.webp","assets/rabbit-happy-BOs2ouqb.webp","assets/rabbit-home-B-SeeDj-.webp","assets/rabbit-idle-CYi70EtP.webp","assets/rabbit-think-C0EI9YpU.webp","assets/robot-01-Doscja3t.webp","assets/robot-02-CKu19Bzj.webp","assets/robot-03-JmHQ--iF.webp","assets/robot-04-H-fuBiJ_.webp","assets/robot-05-Bk6Fw40A.webp","assets/robot-06-C_6m9u-h.webp","assets/robot-07-Ci-dCwTZ.webp","assets/robot-08-BtF6hR1T.webp","assets/robot-09-BsqZyHtM.webp","assets/robot-10-BQ1xdbsB.webp","assets/rocket-01-YOCgzET1.webp","assets/rocket-02-BRRHCiNb.webp","assets/rocket-03-BIYoKHNa.webp","assets/rocket-04-KT2H9Cna.webp","assets/rocket-05-I1R7QgtT.webp","assets/rocket-06-DvKjRssc.webp","assets/rocket-07-Bc5ATbuy.webp","assets/rocket-08-BrMaLTfC.webp","assets/rocket-09-oEH9Ayyi.webp","assets/rocket-10-DrGuF8cb.webp","assets/seodang-01-DobDvNp0.webp","assets/seodang-02-CyAsnmbv.webp","assets/seodang-03-T-KT-Tsg.webp","assets/seodang-04-2X8hNLFL.webp","assets/seodang-05-FxAcm8ys.webp","assets/seodang-06-B1EHw89m.webp","assets/seodang-07-oP0_KhZY.webp","assets/seodang-08-DDewzh8R.webp","assets/seodang-09-D7yaHOh8.webp","assets/seodang-10-BFcs_sVj.webp","assets/snow-01-DEoWeYjC.webp","assets/snow-02-90trLBfs.webp","assets/snow-03-DFF-cCDS.webp","assets/snow-04-DrNOzAI-.webp","assets/snow-05-CW4aR919.webp","assets/snow-06-CYZDUUWl.webp","assets/snow-07-hz6fJ-rU.webp","assets/snow-08-CVd9qsj3.webp","assets/snow-09-BcTaWYd_.webp","assets/snow-10-DObscWYh.webp","assets/star-VAxHGzgt.webp"]
const CACHE = 'studyroom-web'
const url = (f) => new URL(f, self.registration.scope).href
const INDEX = () => url('./')

self.addEventListener('install', (e) => {
  e.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE)
      const have = new Set((await cache.keys()).map((r) => r.url))
      await cache.addAll(SHELL.map(url).filter((u) => !have.has(u)))
      await cache.add(new Request(INDEX(), { cache: 'reload' }))
      await self.skipWaiting()
    })(),
  )
})

self.addEventListener('activate', (e) => {
  e.waitUntil(
    (async () => {
      // 이제 쓰지 않는 파일을 지운다. 그림은 지문이 같으면 남는다
      const cache = await caches.open(CACHE)
      const keep = new Set([INDEX(), ...FILES.map(url)])
      for (const r of await cache.keys()) if (!keep.has(r.url)) await cache.delete(r)
      await self.clients.claim()
    })(),
  )
})

self.addEventListener('fetch', (e) => {
  const { request } = e
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return
  if (request.mode === 'navigate') {
    e.respondWith(
      (async () => {
        const cache = await caches.open(CACHE)
        try {
          const res = await fetch(request, { cache: 'no-cache' })
          // 첫 화면만 첫 화면 자리에 둔다. 저장 공간이 차서 못 두어도 받은 화면은 보여 준다
          const path = request.url.split(/[?#]/)[0]
          if (res.ok && (path === INDEX() || path === url('index.html'))) await cache.put(INDEX(), res.clone()).catch(() => {})
          return res
        } catch {
          return (await cache.match(INDEX())) ?? Response.error()
        }
      })(),
    )
    return
  }
  if (!request.url.startsWith(url('assets/'))) return
  e.respondWith(
    (async () => {
      const cache = await caches.open(CACHE)
      const hit = await cache.match(request)
      if (hit) return hit
      const res = await fetch(request)
      if (res.ok) await cache.put(request, res.clone()).catch(() => {})
      return res
    })(),
  )
})
