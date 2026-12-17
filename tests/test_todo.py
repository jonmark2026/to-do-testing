from playwright.sync_api import Page, expect


def test_starts_empty(page: Page, base_url: str):
    page.goto(base_url)
    expect(page.get_by_role("heading", name="To-do")).to_be_visible()
    expect(page.locator("#count")).to_have_text("0 tasks left")
    expect(page.get_by_text("No tasks yet. Add one above.")).to_be_visible()
    expect(page.get_by_role("listitem")).to_have_count(0)


def test_add_task(page: Page, base_url: str):
    page.goto(base_url)
    page.get_by_label("New task").fill("Buy milk")
    page.get_by_role("button", name="Add").click()

    item = page.get_by_role("listitem").filter(has_text="Buy milk")
    expect(item).to_be_visible()
    expect(page.get_by_label("New task")).to_have_value("")
    expect(page.locator("#count")).to_have_text("1 task left")
    expect(page.get_by_text("No tasks yet. Add one above.")).to_be_hidden()


def test_blank_task_is_ignored(page: Page, base_url: str):
    page.goto(base_url)
    page.get_by_label("New task").fill("   ")
    page.get_by_role("button", name="Add").click()

    expect(page.get_by_role("listitem")).to_have_count(0)
    expect(page.locator("#count")).to_have_text("0 tasks left")


def test_complete_task_updates_count(page: Page, base_url: str):
    page.goto(base_url)
    page.get_by_label("New task").fill("Walk the dog")
    page.get_by_role("button", name="Add").click()

    item = page.get_by_role("listitem").filter(has_text="Walk the dog")
    item.get_by_role("checkbox", name="Walk the dog").check()

    expect(item).to_have_class("done")
    expect(page.locator("#count")).to_have_text("0 tasks left")


def test_delete_task(page: Page, base_url: str):
    page.goto(base_url)
    page.get_by_label("New task").fill("Take out the trash")
    page.get_by_role("button", name="Add").click()

    page.get_by_role("button", name="Delete Take out the trash").click()

    expect(page.get_by_role("listitem")).to_have_count(0)
    expect(page.get_by_text("No tasks yet. Add one above.")).to_be_visible()


def test_tasks_persist_after_reload(page: Page, base_url: str):
    page.goto(base_url)
    page.get_by_label("New task").fill("Read a chapter")
    page.get_by_role("button", name="Add").click()
    page.reload()

    expect(page.get_by_role("listitem").filter(has_text="Read a chapter")).to_be_visible()
    expect(page.locator("#count")).to_have_text("1 task left")
