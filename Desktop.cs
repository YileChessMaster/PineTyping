using System;
using System.Drawing;
using System.IO;
using System.Windows.Forms;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

internal sealed class Desktop : Form
{
    private const string Home = "https://pine-typing.local/index.html";
    private readonly WebView2 view = new WebView2 { Dock = DockStyle.Fill };

    [STAThread]
    private static void Main()
    {
        Application.EnableVisualStyles();
        Application.SetCompatibleTextRenderingDefault(false);
        Application.Run(new Desktop());
    }

    private Desktop()
    {
        Text = "松林打字";
        Icon = Icon.ExtractAssociatedIcon(Application.ExecutablePath);
        BackColor = Color.FromArgb(24, 59, 48);
        MinimumSize = new Size(960, 680);
        var screen = Screen.PrimaryScreen.WorkingArea;
        Size = new Size(Math.Min(1440, screen.Width), Math.Min(960, screen.Height));
        StartPosition = FormStartPosition.CenterScreen;
        Controls.Add(view);
    }

    protected override async void OnShown(EventArgs e)
    {
        base.OnShown(e);
        try
        {
            var profile = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
                "PineTyping", "WebView");
            await view.EnsureCoreWebView2Async(await CoreWebView2Environment.CreateAsync(null, profile));
            var browser = view.CoreWebView2;
            browser.Settings.AreBrowserAcceleratorKeysEnabled = false;
            browser.Settings.AreDefaultContextMenusEnabled = false;
            browser.Settings.AreDevToolsEnabled = false;
            browser.Settings.IsStatusBarEnabled = false;
            browser.NavigationStarting += (sender, args) => args.Cancel = args.Uri != Home;
            browser.NewWindowRequested += (sender, args) => args.Handled = true;
            browser.SetVirtualHostNameToFolderMapping("pine-typing.local",
                Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "practice"),
                CoreWebView2HostResourceAccessKind.Deny);
            browser.Navigate(Home);
            view.Focus();
        }
        catch (WebView2RuntimeNotFoundException)
        {
            MessageBox.Show("请安装 Microsoft Edge WebView2 运行时，然后重新打开松林打字。",
                Text, MessageBoxButtons.OK, MessageBoxIcon.Information);
            Close();
        }
        catch (Exception error)
        {
            MessageBox.Show("无法打开练习界面。\n" + error.Message, Text,
                MessageBoxButtons.OK, MessageBoxIcon.Error);
            Close();
        }
    }
}
