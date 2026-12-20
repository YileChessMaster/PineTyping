Unicode true
!include "MUI2.nsh"
!include "x64.nsh"

Name "松林打字"
OutFile "${PINE_OUTPUT}"
InstallDir "D:\Program Files\PineTyping"
InstallDirRegKey HKCU "Software\PineTyping" "InstallDir"
RequestExecutionLevel user
SetCompressor /SOLID lzma

!define MUI_ICON "assets\pine.ico"
!define MUI_ABORTWARNING
!insertmacro MUI_PAGE_DIRECTORY
!insertmacro MUI_PAGE_INSTFILES
!define MUI_FINISHPAGE_RUN "$INSTDIR\PineTyping.exe"
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "SimpChinese"

Function .onInit
  ${IfNot} ${RunningX64}
    MessageBox MB_ICONSTOP "这个安装包需要 64 位 Windows。"
    Abort
  ${EndIf}
FunctionEnd

Section "松林打字"
  SetOutPath "$INSTDIR"
  File /r "${PINE_STAGE}\*"
  WriteUninstaller "$INSTDIR\Uninstall.exe"
  WriteRegStr HKCU "Software\PineTyping" "InstallDir" "$INSTDIR"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\PineTyping" "DisplayName" "松林打字"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\PineTyping" "DisplayVersion" "1.5.0"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\PineTyping" "DisplayIcon" "$INSTDIR\PineTyping.exe"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\PineTyping" "UninstallString" '$\"$INSTDIR\Uninstall.exe$\"'
  WriteRegDWORD HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\PineTyping" "NoModify" 1
  WriteRegDWORD HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\PineTyping" "NoRepair" 1
  CreateShortcut "$SMPROGRAMS\松林打字.lnk" "$INSTDIR\PineTyping.exe"
SectionEnd

Section "Uninstall"
  Delete "$SMPROGRAMS\松林打字.lnk"
  Delete "$INSTDIR\practice\assets\forest.webp"
  Delete "$INSTDIR\practice\assets\boy.webp"
  Delete "$INSTDIR\practice\app.css"
  Delete "$INSTDIR\practice\app.js"
  Delete "$INSTDIR\practice\index.html"
  RMDir "$INSTDIR\practice\assets"
  RMDir "$INSTDIR\practice"
  Delete "$INSTDIR\Microsoft.Web.WebView2.Core.dll"
  Delete "$INSTDIR\Microsoft.Web.WebView2.WinForms.dll"
  Delete "$INSTDIR\WebView2Loader.dll"
  Delete "$INSTDIR\WebView2-LICENSE.txt"
  Delete "$INSTDIR\PineTyping.exe"
  Delete "$INSTDIR\Uninstall.exe"
  RMDir "$INSTDIR"
  DeleteRegKey HKCU "Software\PineTyping"
  DeleteRegKey HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\PineTyping"
SectionEnd
