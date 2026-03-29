const https = require('https');
const fs = require('fs');

const url = "https://lh3.googleusercontent.com/rd-gg-dl/AOI_d__0UJfjaNrVDaeEiJ2dY2UvITH_GPZk0uBb2weF70jpcG5cu5FiqXVxQpxnAznK3rudaN_uWicyxS8jYmSR1-ZVuq_efCMt_jPFaSb39TsDmaKTQczfMapfVLF7dxApmjXTq_bQhnabtylXilXNggrw82W2_FFkODyX3kHS7K03BjZZtEcWhbjgpt1FLGdoLmVytUfHxg_2i1AhDXF7n3aiCYO7WK2POsND_L9iebV2Udsp8KpRXQZ2_G6tNPpDzCF78jSkrZhCgWnVlguF_MV1ukz4KM8cC4xD79h-8mUvnA_OYvDigWm0xf9W_5C26tWKPd1yhUwYc7SwhjY8XiakCSJwELWEQYj7Vx6efjr5umVbWvsS1KGNX2uXW9ry0NHLLt3oatgVeXQrxZGNvxWgugTrTzs-yV57NCUSTtHEiuFcGXVD80E_hQq2W-xD-72IZEg9Fr3euN916tvi4bjY7dLBnypTPJOS2yWixMSxD2324r1TEpksPCNNF_KA4XJ-h7cWA3Qhl4yC_cNHyLEGEi68cfptaoCuaZGhtLDagLfVWgRAKCcd6juE-U7Nk8C93wWPd9LtOtxbSy4_Sb4RiSZazaVd29tKCiXadutBRs5QOfVTQ0piS6sqtAayBLPRCk49cB9zG3RVYViKytYjFo8xZ0Odr45Yg3NEgoNzkkEfJZV_jnFgJmOgMUzg1Pbb7AJ097R0kpWSE_pExb1MmRmrf0WcIZeM_Gbsq6yu-25QfbLvtlQj-B-hcaebddDfq7coFGdSP-dFv5lTg0A_XmL4_vqj9lxpqkBQcO1vzdXvkHeQzetCDZbRWT2PFDrcbVkzo0pxdV6qLpQma3Id5HH7SksjEGHyXVGvkssLK6ZGExdtiFN9ooePOoFc8B0n5LLaO3ovEb2amREkmCN0KVWzQ1e47CT8QaDIr6KQAjb8I8Uhv40Mv3GbWoQlzmXk7zXlOoFW2Zwyx8VLV-0ZiKLs2BwYuHaL-I54Y3_IXZ6m0-sHUpznv3cSVtOFWcwioi6NWQ91u52NgtSM39u62aAJmlHkDnDDKSQLVbjH-GS-JnIn1G4TstKNkdXfSIhIMIEsBBqZMcWfCxXNNnbQzOeXLNmhKQHvs-cVGJa3pgRVi_y-Wu8fR5WEL9zXH8gil57L1vwDrVQBPzZulCvqVKvsLSiR0zi3tttDH518azRLtbTb5UNWV_MPbU2dKb_eAB49tN57LMrAc5Og67CkC682NQnau1tOJnb9ZzqSnql2tQX3Y_WfFRpfwmzRTdEOulSThvm8ro_cykWVUhLtVr3J38g=s1024-rj";

if (!fs.existsSync('./public')) {
  fs.mkdirSync('./public');
}

const file = fs.createWriteStream("public/anglerfish.png");
https.get(url, function(response) {
  response.pipe(file);
  file.on("finish", () => {
    file.close();
    console.log("Download Completed");
  });
}).on("error", (err) => {
  console.log("Error: ", err.message);
});
