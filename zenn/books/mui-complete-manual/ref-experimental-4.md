---
title: "実験的なAPI：クラス名のジェネレーターと密度の強化（4/4）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので4章に分けています（これは4章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Enhance density](https://mui.com/material-ui/experimental-api/enhance-density/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

デモ「DensityRecipesDemo」（[公式サイトで動きを見る](https://mui.com/material-ui/experimental-api/enhance-density/#density-recipes)）

```html-embed
<div class="mui-demo"><div class="x8"><div class="x9"><div class="xa"><div class="x0" data-shrink="true" id="_r_2_-label">Density</div><div class="MuiInputBase-root MuiInputBase-formControl x1"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="_r_2_-label" id="_r_2_" class="MuiSelect-select x2">Medium</div><svg class="xb" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg><fieldset aria-hidden="true" class="xc"><legend class="xd"><span>Density</span></legend></fieldset></div></div><label class="MuiFormControlLabel-labelPlacementEnd xe"><span class="x3"><span class="xf"><input role="switch" class="MuiSwitch-input xg" type="checkbox" style=""><span class="xh"></span></span><span class="MuiSwitch-track xi"></span></span><span class="MuiTypography-root xj">Height measurement</span></label></div><div class="xk"><div class="xl" style="overflow: hidden; margin-bottom: 0px;"><div aria-label="example UI" role="tablist" class="xm"><span class="Mui-selected xn" role="tab" aria-selected="true">Pricing</span><span class="xn" role="tab" aria-selected="false">Product</span><span class="xn" role="tab" aria-selected="false">Settings</span></div><span class="xo" style="left: 191px; width: 90px;"></span></div></div><hr class="xp"><div class="xq"><div class="xr"><div><div class="xs"><div class="xt"><h2 class="MuiTypography-root xu">Pricing</h2><p class="MuiTypography-root xv">Start free. Move up a plan when you need more room.</p></div><div class="xw"><div class="MuiCardContent-root xx"><div class="xy" data-measure="true"><div class="xz"><h3 class="MuiTypography-root x10">Team</h3><div class="x4"><span class="x11">Recommended</span></div></div><label class="MuiFormControlLabel-labelPlacementStart x12"><span class="x3"><span class="Mui-checked x13"><input role="switch" class="MuiSwitch-input xg" type="checkbox" checked="" style=""><span class="xh"></span></span><span class="MuiSwitch-track x14"></span></span><span class="MuiTypography-root x15">Annual</span></label></div><p class="MuiTypography-root x16">For growing product teams</p><hr class="x17"><div class="x18" data-measure="true"><p class="MuiTypography-root x19">$18</p><p class="MuiTypography-root x16">per editor, billed yearly</p></div><hr class="x17"><p class="MuiTypography-root x1a">Includes:</p><ul class="x1b"><li data-measure="true" class="x1c"><div class="x1d"><svg class="x1e" aria-hidden="true" viewBox="0 0 24 24"><path d="M13 3c-4.97 0-9 4.03-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42C8.27 19.99 10.51 21 13 21c4.97 0 9-4.03 9-9s-4.03-9-9-9m-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8z"></path></svg></div><div class="x1f"><p class="MuiTypography-root MuiListItemText-primary x1a">Version history and restore</p></div></li><li data-measure="true" class="x1c"><div class="x1d"><svg class="x1e" aria-hidden="true" viewBox="0 0 24 24"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3m-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3m0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5m8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5"></path></svg></div><div class="x1f"><p class="MuiTypography-root MuiListItemText-primary x1a">Shared workspaces</p></div></li><li data-measure="true" class="x1c"><div class="x1d"><svg class="x1e" aria-hidden="true" viewBox="0 0 24 24"><path d="M2 20h20v-4H2zm2-3h2v2H4zM2 4v4h20V4zm4 3H4V5h2zm-4 7h20v-4H2zm2-3h2v2H4z"></path></svg></div><div class="x1f"><p class="MuiTypography-root MuiListItemText-primary x1a">Unlimited project archive</p></div></li><li data-measure="true" class="x1c"><div class="x1d"><svg class="x1e" aria-hidden="true" viewBox="0 0 24 24"><path d="M9 5v2h6.59L4 18.59 5.41 20 17 8.41V15h2V5z"></path></svg></div><div class="x1f"><p class="MuiTypography-root MuiListItemText-primary x1a">Scheduled exports</p></div></li><li data-measure="true" class="x1c"><div class="x1d"><svg class="x1e" aria-hidden="true" viewBox="0 0 24 24"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2m6.93 6h-2.95c-.32-1.25-.78-2.45-1.38-3.56 1.84.63 3.37 1.91 4.33 3.56M12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96M4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2s.06 1.34.14 2zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56-1.84-.63-3.37-1.9-4.33-3.56m2.95-8H5.08c.96-1.66 2.49-2.93 4.33-3.56C8.81 5.55 8.35 6.75 8.03 8M12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96M14.34 14H9.66c-.09-.66-.16-1.32-.16-2s.07-1.35.16-2h4.68c.09.65.16 1.32.16 2s-.07 1.34-.16 2m.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95c-.96 1.65-2.49 2.93-4.33 3.56M16.36 14c.08-.66.14-1.32.14-2s-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2z"></path></svg></div><div class="x1f"><p class="MuiTypography-root MuiListItemText-primary x1a">Extra regions <span class="MuiTypography-root x16">(add-on)</span></p></div></li></ul></div><div class="x5"><span class="x6" data-measure="true" role="button" style="text-align: center;">Choose Team</span></div></div><div class="x1g"><div class="MuiCardContent-root x1h"><h3 class="MuiTypography-root x10">Organization</h3><p class="MuiTypography-root x16">Volume pricing, audit logs, and onboarding support.</p></div><div class="x5"><span class="x7" data-measure="true" role="button" style="text-align: center;">Contact sales</span></div></div></div></div></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-default:#fff;color-scheme:light}.x0{color:rgba(0,0,0,0.6);font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;letter-spacing:0.00938em;padding:0px;line-height:1.5;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;position:absolute;left:0px;top:0px;transform-origin:left top;z-index:1;max-width:calc(133% - 32px);transform:translate(14px,clamp(-0.475lh,(var(--_labelContentTop,calc((32px - 4px - 1lh) / 2)) - 0.28lh) * 999,-0.375lh)) scale(0.75)}.x1{--_outlinedInputPadBlock:calc((32px - 4px - 1lh) / 2);font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;letter-spacing:0.00938em;color:rgba(0,0,0,0.87);box-sizing:border-box;display:inline-flex;align-items:center;line-height:1.5;gap:4px;position:relative;border-radius:4px}.x3{--_touchSize:32px;--_thumbWidth:16px;--_thumbHeight:16px;--_trackWidth:calc(var(--_thumbHeight) * 1.7);--_trackHeight:calc(var(--_thumbHeight) * 0.7);--_edgePull:calc((max(var(--_thumbHeight),var(--_trackHeight)) - var(--_touchSize)) / 2);--_defaultPull:calc((16px - 32px) / 2);display:inline-flex;overflow:hidden;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle;width:calc(var(--_trackWidth) + var(--_touchSize) - var(--_trackHeight));height:var(--_touchSize);padding:calc((var(--_touchSize) - var(--_trackHeight)) / 2);margin-left:var(--_switchMarginLeft,0px);margin-right:var(--_switchMarginRight,0px)}.x4{--_height:calc(32px - 4px);--_paddingInline:8px;max-width:100%;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap;text-decoration:none;padding:0px;vertical-align:middle;box-sizing:border-box;background-color:transparent;color:rgb(25,118,210);border:1px solid rgba(25,118,210,0.7);height:var(--_height);padding-inline:var(--_paddingInline);border-radius:var(--_height);gap:4px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.x6,.x7{--variant-outlinedColor:#1976d2;--variant-outlinedBorder:rgba(25,118,210,0.5);--variant-containedColor:#fff;--variant-containedBg:#1976d2;--_padInline:16px;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;min-width:64px}.x6{padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px;width:100%;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;padding-block:0px;gap:8px;padding-inline:var(--_padInline);min-height:32px}.x7{border-radius:4px;padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor);font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;padding-block:0px;gap:8px;padding-inline:var(--_padInline);min-height:32px}.mui-demo{justify-content:center;padding:24px;display:flex}.x8{width:100%}.x9,.x5,.xm,.xs,.xt,.xz,.xy,.x18,.x1c{display:flex}.x9,.x5{align-items:center}.x9{gap:16px;flex-wrap:wrap;padding-top:8px;padding-bottom:16px}.x5{padding:8px;padding:16px;padding-top:var(--_padTop,16px);gap:8px}.xm{justify-content:center}.xs,.xt{flex-direction:column}.xs{align-items:center;max-width:420px;margin-left:auto;margin-right:auto}.xt{text-align:center}.xz,.xy,.x18{flex-direction:row}.xz,.xy{align-items:center}.xy{justify-content:space-between;flex-wrap:wrap}.x18{align-items:baseline}.x1c{justify-content:flex-start;align-items:center;position:relative;text-decoration:none;width:100%;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;gap:8px;padding-block:8px}.xa,.xe,.x12,.xf,.x13,.xn{display:inline-flex}.xa{flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;min-width:140px}.xe,.x12,.xf,.x13,.xn{align-items:center}.xe,.x12{vertical-align:middle;margin-left:-11px;margin-right:16px}.xe{margin-left:var(--_labelMarginLeft,0px);margin-right:var(--_labelMarginRight,0px);margin-left:auto;margin-right:0px}.x12{flex-direction:row-reverse;margin-right:-11px;margin-left:16px;margin-left:var(--_labelMarginLeft,0px);margin-right:var(--_labelMarginRight,0px)}.xf,.x13,.xn{justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit}.xf,.x13{padding:9px;border-radius:50%;position:absolute;top:0;left:0;z-index:1;color:#fff;padding:calc((var(--_touchSize) - var(--_thumbHeight)) / 2);border-radius:var(--_touchSize)}.xn{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:rgba(0,0,0,0.6);min-height:32px;line-height:1.75;padding-block:0;padding-inline:12px;gap:4px;text-transform:none}.x2{-moz-appearance:none;-webkit-appearance:none;border-radius:0;border-radius:4px;font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding-top:1px;padding-block:calc((32px - 1lh) / 2);padding-block:calc((32px - 4px - 1lh) / 2);padding:16.5px 14px;padding:8.5px 14px;padding-block:var(--_outlinedInputPadBlock);padding-left:12px}.x1e,.xb{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem;font-size:16px}.xb{position:absolute;right:0;top:calc(50% - .5em);color:rgba(0,0,0,0.54);right:7px;right:8px}.xc{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(0,0,0,0.23)}.xd{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap;max-width:100%}.xg,.xo{position:absolute}.xg{opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.xo{height:2px;bottom:0;width:100%;background-color:#1976d2}.xh{box-shadow:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%;width:var(--_thumbWidth);height:var(--_thumbHeight);border-radius:var(--_touchSize)}.xi,.x14{height:100%;width:100%;border-radius:7px;z-index:-1}.xi{background-color:#000;opacity:0.38;border-radius:var(--_trackHeight)}.x14{background-color:rgba(0,0,0,0.38);border-radius:var(--_trackHeight)}.xj,.xv,.xu,.x15,.x1a,.x16,.x10,.x19,.xp,.x17{margin:0}.xj,.xv,.xu,.x15,.x1a,.x16,.x10,.x19{font-family:"Roboto","Helvetica","Arial",sans-serif}.xj,.xv,.xu,.x15,.x1a,.x16{font-weight:400}.xj,.xv{font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.xv{color:rgba(0,0,0,0.6)}.xu{font-size:1.5rem;line-height:1.334;letter-spacing:0em}.x15{font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em}.x1a,.x16{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.x16{color:rgba(0,0,0,0.6)}.x10,.x19{font-weight:500}.x10{font-size:0.875rem;line-height:1.57;letter-spacing:0.00714em}.x19{font-size:1.25rem;line-height:1.6;letter-spacing:0.0075em}.xp,.x17{flex-shrink:0;border-width:0;border-style:solid}.xp{border-color:var(--mui-palette-divider);border-bottom-width:thin}.x17{border-color:rgba(0,0,0,0.12);border-bottom-width:thin}.xk,.x11{overflow:hidden}.xk{min-height:48px;-webkit-overflow-scrolling:touch;display:flex;min-height:32px}.x11{text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap;padding-left:11px;padding-right:11px;padding-left:8px;padding-right:8px;padding-left:7px;padding-right:7px;padding-inline:0}.xl,.xr{position:relative}.xl{display:inline-block;flex:1 1 auto;white-space:nowrap;overflow-x:hidden;width:100%}.xr{padding-top:calc(4 * var(--mui-spacing));padding-bottom:calc(4 * var(--mui-spacing));padding-left:calc(9 * var(--mui-spacing));padding-right:calc(9 * var(--mui-spacing));min-width:520px}.xq{overflow-x:auto}.x1g,.xw{background-color:#fff;color:rgba(0,0,0,0.87);border-radius:4px;border:1px solid rgba(0,0,0,0.12);overflow:hidden;width:100%}.xw{border-color:#1976d2}.x1h,.xx{padding:16px;padding:16px}.xx{display:flex;flex-direction:column;gap:12px}.x1b{list-style:none;margin:0;padding:0;position:relative}.x1d{min-width:36px;color:rgba(0,0,0,0.54);flex-shrink:0;display:inline-flex;min-width:16px}.x1f{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px;margin:0}.MuiInputBase-root:has(> .x2){--_endAdornment:0px}.MuiInputBase-root:has(> .x2){--_caret:32px}.MuiInputBase-root:has(> .x2 ~ .MuiInputAdornment-root){--_endAdornment:28px}.MuiInputBase-root:has(> .x2.MuiSelect-select){--_caret:calc(16px + 12px)}.MuiInputBase-root:has(> .x2.MuiSelect-select ~ .MuiInputAdornment-root){--_endAdornment:16px}.MuiFormControlLabel-labelPlacementEnd:has(.x3){--_labelMarginLeft:calc((16px - 32px) / 2)}.MuiFormControlLabel-labelPlacementStart:has(.x3){--_labelMarginRight:calc((16px - 32px) / 2)}.MuiFormControlLabel-labelPlacementEnd .x3{--_switchMarginLeft:calc(var(--_edgePull) - var(--_defaultPull))}.MuiFormControlLabel-labelPlacementStart .x3{--_switchMarginRight:calc(var(--_edgePull) - var(--_defaultPull))}.MuiCardContent-root + .x5{--_padTop:0}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x2[multiple]{height:auto}.x2:not([multiple]) option,.x2:not([multiple]) optgroup{background-color:#fff}.x2.x2.x2{padding-right:calc(var(--_caret,32px) + var(--_endAdornment,0px))}.x2.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.x2.MuiSelect-select{min-height:auto}.x2.MuiSelect-select.x2.MuiSelect-select{padding-right:calc(var(--_caret) + var(--_endAdornment,0px))}.x2::-webkit-input-placeholder{color:currentColor;opacity:0.42}.x2:invalid{box-shadow:none}.x2::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x2::-webkit-input-placeholder{opacity:0!important}.x2:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x2:where(:not(.MuiSelect-select,.MuiNativeSelect-multiple)){height:1lh}.x2:-webkit-autofill{border-radius:inherit}.x2:where(:not(.MuiSelect-select,.MuiNativeSelect-select)){padding-right:12px}.xd>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.xf.Mui-checked{transform:translateX(20px)}.xf.Mui-checked+.MuiSwitch-track{opacity:0.5}.xf .MuiSwitch-input{left:-100%;width:300%}.xf.Mui-checked{color:#1976d2}.xf.Mui-checked+.MuiSwitch-track{background-color:#1976d2}.xf.Mui-checked{transform:translateX(calc(1 * (var(--_trackWidth) - var(--_trackHeight) - (var(--_thumbWidth) - var(--_thumbHeight)))))}@media (forced-colors: active){.xi{box-sizing:border-box;border:1px solid ButtonBorder}}.xn.Mui-selected{color:#1976d2}.xs>:not(style):not(style){margin:0}.xs>:not(style)~:not(style){margin-top:24px}.xt>:not(style):not(style){margin:0}.xt>:not(style)~:not(style){margin-top:4px}.xx:last-child{padding-bottom:24px}.xx:last-child{padding-bottom:16px}.xy>:not(style):not(style){margin:0}.xy>:not(style)~:not(style){margin-left:8px}.xz>:not(style):not(style){margin:0}.xz>:not(style)~:not(style){margin-left:8px}.x13.Mui-checked{transform:translateX(20px)}.x13.Mui-checked+.MuiSwitch-track{background-color:rgba(0,0,0,0.5)}.x13 .MuiSwitch-input{left:-100%;width:300%}.x13.Mui-checked{color:#1976d2}.x13.Mui-checked+.MuiSwitch-track{background-color:rgba(25,118,210,0.5)}.x13.Mui-checked{transform:translateX(calc(1 * (var(--_trackWidth) - var(--_trackHeight) - (var(--_thumbWidth) - var(--_thumbHeight)))))}@media (forced-colors: active){.x14{box-sizing:border-box;border:1px solid ButtonBorder}}.x18>:not(style):not(style){margin:0}.x18>:not(style)~:not(style){margin-left:4px}.MuiTypography-root:where(.x1f .MuiListItemText-primary){display:block}.MuiTypography-root:where(.x1f .MuiListItemText-secondary){display:block}.x5>:not(style)~:not(style){margin-left:8px}.x5>:not(style)~:not(style){margin-left:0}.x1h:last-child{padding-bottom:24px}.x1h:last-child{padding-bottom:16px}.mui-demo{background-color:#fff;color:rgba(0,0,0,0.87);color-scheme:light}</style>
```

:::details DensityRecipesDemo.tsx（コード、137行）
```tsx:DensityRecipesDemo.tsx
import * as React from 'react';
import {
  createTheme,
  unstable_enhanceDensity as enhanceDensity,
  ThemeProvider,
} from '@mui/material/styles';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import FormControlLabel from '@mui/material/FormControlLabel';
import MenuItem from '@mui/material/MenuItem';
import Switch from '@mui/material/Switch';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import TextField from '@mui/material/TextField';
import densityRecipes from './densityRecipes';
import recipeUis from './recipeUis';
import type { Claim } from './densityAnnotations';
import { Annotate, useClaims } from './densityAnnotations';

const colorSchemes = { light: true, dark: true };

const chromeTheme = enhanceDensity(createTheme({ colorSchemes }));

const CLAIMS: Claim[] = [
  {
    on: '[data-measure]:not([data-measure="left"])',
    aspect: 'touch-target',
    route: { gutter: 'right' },
  },
  {
    on: '[data-measure="left"]',
    aspect: 'touch-target',
    route: { gutter: 'left' },
  },
];

export default function DensityRecipesDemo() {
  // @focus-start @padding 1
  const [recipeId, setRecipeId] = React.useState('medium');
  const [measured, setMeasured] = React.useState(false);
  const [uiIndex, setUiIndex] = React.useState(0);
  const stageRef = React.useRef<HTMLDivElement>(null);
  const demoRef = React.useRef<HTMLDivElement>(null);
  const state = useClaims(stageRef, demoRef, measured ? CLAIMS : []);

  const recipe =
    densityRecipes.find((item) => item.id === recipeId) ?? densityRecipes[1];

  const theme = React.useMemo(
    () =>
      enhanceDensity(
        createTheme({
          colorSchemes,
          focusVisible: true,
          typography: recipe.typography,
        }),
        recipe.scale,
      ),
    [recipe],
  );

  const Ui = recipeUis[uiIndex].Component;

  return (
    <Box sx={{ width: '100%' }}>
      <ThemeProvider theme={chromeTheme}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 2,
            flexWrap: 'wrap',
            pt: 1,
            pb: 2,
          }}
        >
          <TextField
            select
            size="small"
            label="Density"
            value={recipeId}
            onChange={(event) => setRecipeId(event.target.value)}
            sx={{ minWidth: 140 }}
          >
            {densityRecipes.map((item) => (
              <MenuItem key={item.id} value={item.id}>
                {item.label}
              </MenuItem>
            ))}
          </TextField>
          <FormControlLabel
            sx={{ ml: 'auto', mr: 0 }}
            control={
              <Switch
                checked={measured}
                onChange={(event) => setMeasured(event.target.checked)}
              />
            }
            label="Height measurement"
          />
        </Box>
        <Tabs
          value={uiIndex}
          onChange={(event, next) => setUiIndex(next)}
          aria-label="example UI"
          slotProps={{ list: { sx: { justifyContent: 'center' } } }}
        >
          {recipeUis.map((ui) => (
            <Tab key={ui.id} label={ui.label} sx={{ textTransform: 'none' }} />
          ))}
        </Tabs>
      </ThemeProvider>
      <Divider />
      <Box sx={{ overflowX: 'auto' }}>
        <Box
          ref={stageRef}
          sx={{
            position: 'relative',
            py: 4,
            px: 9,
            minWidth: 520,
          }}
        >
          <ThemeProvider theme={theme}>
            <Box ref={demoRef}>
              <Ui />
            </Box>
          </ThemeProvider>
          {measured && state ? (
            <Annotate items={state.items} bounds={state.bounds} />
          ) : null}
        </Box>
      </Box>
    </Box>
  );
  // @focus-end
}
```
:::
