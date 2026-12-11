# DropSafe on Aevum testnet: proof

Contract: [`0x9E1dDeB7bEF7d3eCCb63a9afb893C07409305feC`](https://explorer-test.qday.info/address/0x9E1dDeB7bEF7d3eCCb63a9afb893C07409305feC) (deploy block 5369696, chain 44005)

## One order, start to finish

| Step | Transaction |
|---|---|
| Buyer pays 0.80 tUSD8 into escrow | [0x1a17…7b3c](https://explorer-test.qday.info/tx/0x1a176ddb2222eefad8cd2aa50c6c18574405069efcec43176a4bdad2ea307b3c) |
| Dispatch agent assigns the rider | [0xa035…8cfd](https://explorer-test.qday.info/tx/0xa0353a2c0e27a02910ad18cb3fbcf8e0182cb3f3f032017fb4ea50d36fc98cfd) |
| Rider enters the code, money splits | [0x049b…127e](https://explorer-test.qday.info/tx/0x049bd38e643984d9376c3b3351aba5524ad1be7809205841c48eef69e0e0127e) |

## Attacks, all blocked on chain

| Attack | Stopped by | Transaction |
|---|---|---|
| Shopping agent pays a merchant outside its mandate | `MerchantNotInMandate` | [0xbf5b…4e8c](https://explorer-test.qday.info/tx/0xbf5bb15b4110782be3d1b0accdf7b950b80be8374adb503120e7d3b904f04e8c) |
| Shopping agent spends over its per-order cap | `OverCallCap` | [0x27fb…f1e9](https://explorer-test.qday.info/tx/0x27fb5ab5d6635a9706b5aea7b9bba6ad416aada9a003c22ff81a99c9be91f1e9) |
| Stranger releases escrow with a guessed code | `WrongDeliveryCode` | [0x69bc…e86d](https://explorer-test.qday.info/tx/0x69bc977a89d10b2e9836f17ca33fda57a803ab766d48d58c65f59d64a803e86d) |
| Attacker re-scopes the merchant's agent key | `NotAllowed` | [0x9a89…791e](https://explorer-test.qday.info/tx/0x9a89980a26171908611034d1d722a9dc4da8b88c61e6e9e2716ad1884698791e) |
| Revoked agent key tries to act | `NotAllowed` | [0xd90c…0cfe](https://explorer-test.qday.info/tx/0xd90c8e9ada0f1c79fd4ec69d022e6e631a2fbeb11b26d677de3867104d710cfe) |
| Look-alike merchant "Northwind Go0ds" | Confirmation of Payee (unverified) | on-chain registry read |

## From the live site

Live demo: https://dropsafe-liard.vercel.app

| Step | Transaction |
|---|---|
| Buyer pays 0.65 tUSD8 into escrow | [0x89bc…c41a](https://explorer-test.qday.info/tx/0x89bceaa046917ef49b955f3c4e92380c61a0661cdb484a78cdd0ded8ce74c41a) |
| Merchant assigns the rider | [0x3054…e076](https://explorer-test.qday.info/tx/0x3054861b802473123af9ca9985a6ddabea9df622a2b908af4a6f815dac7ce076) |
| Rider enters the code, money splits | [0xd5f0…b776](https://explorer-test.qday.info/tx/0xd5f0842f022614789c042a3442d1fa1493fc1d24cd5def18167274d48090b776) |
